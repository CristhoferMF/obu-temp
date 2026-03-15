<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Api\CandidatoController;
use App\Http\Requests\CompleteAndSaveFichaIngresanteRequest;
use App\Http\Requests\StoreFichaIngresanteRequest;
use App\Http\Requests\UpdateFichaIngresanteRequest;
use App\Jobs\SendBulkFichaIngresanteEmailJob;
use App\Mail\FichaIngresanteMail;
use App\Models\FichaIngresante;
use App\Models\FichaIngresanteAlumno;
use App\Models\FichaIngresantePariente;
use FcctpUsmp\MasterDatabase\Models\T\TEscuela;
use FcctpUsmp\MasterDatabase\Models\T\TSede;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Mail;
use Master\Database\Models\MCliente;

class FichaIngresanteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        Gate::authorize('viewAny', FichaIngresante::class);

        return inertia('ficha_ingresantes/index/page');
    }

    public function codper(string $codper)
    {
        Gate::authorize('viewAny', FichaIngresante::class);

        $builder = FichaIngresante::query()
            ->where('codper', $codper);

        CandidatoController::generateTmpMCliente($builder);

        $datatableBuilder = (clone $builder)
            ->select('ficha_ingresantes.*', 'tmp_m_cliente.*')
            ->join('tmp_m_cliente', 'ficha_ingresantes.nummat', '=', 'tmp_m_cliente.nummat');

        return response()->json($datatableBuilder->get());
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreFichaIngresanteRequest $request)
    {
        //
    }

    public function mail(FichaIngresante $fichaIngresante)
    {
        Gate::authorize('viewAny', FichaIngresante::class);

        $cliente = $fichaIngresante->m_cliente;

        Mail::to($cliente->mail_inst)
            ->send(new FichaIngresanteMail(
                fichaIngresante: $fichaIngresante,
                mcliente: $cliente
            ));

        $fichaIngresante->update([
            'notified_at' => now()
        ]);

        return response()->json(['message' => 'success']);
    }

    /**
     * Display the specified resource.
     */
    public function show(FichaIngresante $fichaIngresante)
    {
        Gate::authorize('view', $fichaIngresante);

        $fichaIngresante->load('fichaIngresanteAlumno', 'fichaIngresanteParientes');
        $fichaIngresante->append('m_cliente');
        return inertia('ficha_ingresantes/show/page', [
            'fichaIngresante' => $fichaIngresante
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(FichaIngresante $fichaIngresante)
    {
        //
    }

    public function complete(FichaIngresante $fichaIngresante)
    {
        $fichaIngresante->append('m_cliente');

        return inertia('ficha_ingresantes/complete/page', [
            'fichaIngresante' => $fichaIngresante,
        ]);
    }

    public function bulkStore(Request $request)
    {
        Gate::authorize('create', FichaIngresante::class);

        $request->validate([
            'codper' => 'required|string'
        ]);

        try {
            DB::beginTransaction();

            // Buscar clientes con sem_ing igual al periodo seleccionado
            $clientes = \FcctpUsmp\MasterDatabase\Models\MCliente::query()
                ->join('m_cliente_ingreso', 'm_cliente.nummat', '=', 'm_cliente_ingreso.nummat')
                ->where('m_cliente_ingreso.codper', $request->codper)
                ->where('m_cliente_ingreso.estado', '1')
                ->whereIn('m_cliente_ingreso.cod_sede', [
                    TSede::COD_SEDE_LIMA,
                    // TSede::COD_SEDE_COMAS,
                    // TSede::COD_SEDE_STA_ANITA
                ])->get();

            $count = 0;
            foreach ($clientes as $cliente) {
                // Verificar si ya existe una ficha para este cliente
                $existingFicha = FichaIngresante::where('nummat', $cliente->nummat)->first();

                if (!$existingFicha) {
                    // Crear nueva ficha ingresante
                    FichaIngresante::create([
                        'nummat' => $cliente->nummat,
                        'codper' => $request->codper,
                        'created_at' => now(),
                        'updated_at' => now()
                    ]);
                    $count++;
                }
            }

            DB::commit();

            return response()->json([
                'message' => 'Ingresantes agregados exitosamente',
                'count' => $count
            ]);

        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'message' => 'Error al agregar ingresantes: ' . $e->getMessage()
            ], 500);
        }
    }

    public function bulkMail(Request $request)
    {
        Gate::authorize('viewAny', FichaIngresante::class);

        $request->validate([
            'codper' => 'required|string'
        ]);

        try {
            // Obtener todas las fichas de ingresantes para el periodo seleccionado
            $fichasIngresantes = FichaIngresante::where('codper', $request->codper)->get();

            $count = 0;
            $delaySeconds = SendBulkFichaIngresanteEmailJob::EMAIL_DELAY_SECONDS; // Delay between each email in seconds

            foreach ($fichasIngresantes as $index => $fichaIngresante) {
                // Calculate delay for this specific email
                $delay = $index * $delaySeconds;

                // Despachar el job con el retraso correspondiente
                SendBulkFichaIngresanteEmailJob::dispatch($fichaIngresante)
                    ->delay(now()->addSeconds($delay));
                $count++;
            }

            return response()->json([
                'message' => 'Correos encolados exitosamente',
                'count' => $count
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al encolar correos: ' . $e->getMessage()
            ], 500);
        }
    }

    public function charts(Request $request)
    {
        Gate::authorize('viewAny', FichaIngresante::class);

        $request->validate([
            'codper' => 'nullable|string'
        ]);

        try {
            // Usar MClienteSemestre con join a MCliente para obtener datos reales
            $query = DB::connection('master_database')->table('m_cliente_ingreso')
                ->where('codper', $request->codper)
                ->where('estado', '1')
                ->whereIn('cod_sede', [
                    TSede::COD_SEDE_LIMA,
                    // TSede::COD_SEDE_COMAS,
                    // TSede::COD_SEDE_STA_ANITA
                ]);

            $clientesIngreso = $query->get();

            // Estadísticas generales
            $total = $clientesIngreso->count();

            // Obtener fichas existentes para calcular estados
            $fichasQuery = FichaIngresante::query();
            if ($request->codper) {
                $fichasQuery->where('codper', $request->codper);
            }
            $fichas = $fichasQuery->get();
            $completados = $fichas->whereNotNull('completed_at')->count();
            $notificados = $fichas->whereNotNull('notified_at')->count();
            $pendientes = $fichas->whereNull('completed_at')->count(); // Solo los que tienen ficha pero no completados

            // Distribución por estado
            $porEstado = [
                ['name' => 'Completados', 'value' => $completados, 'color' => '#10b981'],
                ['name' => 'Pendientes', 'value' => $pendientes, 'color' => '#f59e0b'],
                ['name' => 'Notificados', 'value' => $notificados, 'color' => '#3b82f6'],
            ];

            // Tendencia semanal (últimas 4 semanas) - basado en creación de fichas
            $tendenciaSemanal = [];
            for ($i = 3; $i >= 0; $i--) {
                $semana = now()->subWeeks($i)->format('Sem W');
                $semanaCompletados = $fichas->where('completed_at', '>=', now()->subWeeks($i)->startOfWeek())
                    ->where('completed_at', '<=', now()->subWeeks($i)->endOfWeek())->count();
                $semanaNuevos = $fichas->where('created_at', '>=', now()->subWeeks($i)->startOfWeek())
                    ->where('created_at', '<=', now()->subWeeks($i)->endOfWeek())->count();

                $tendenciaSemanal[] = [
                    'semana' => $semana,
                    'completados' => $semanaCompletados,
                    'nuevos' => $semanaNuevos
                ];
            }

            // Distribución por Escuelas - solo completados
            $distribucionEscuelas = [];
            $escuelasColores = [
                '01' => '#f24822',
                '02' => '#0d99ff',
                '03' => '#14ae5c',
            ];

            foreach ($escuelasColores as $codEsc => $color) {
                // Obtener estudiantes de esta escuela
                $estudiantesEscuela = $clientesIngreso->where('cod_esc', $codEsc);

                // Obtener nummats de estos estudiantes
                $nummats = $estudiantesEscuela->pluck('nummat');

                // Contar completados de esta escuela
                $completadosEscuela = $fichas->whereIn('nummat', $nummats)
                    ->whereNotNull('completed_at')
                    ->count();

                if ($completadosEscuela > 0) {
                    $nombreEscuela = $this->getNombreEscuela($codEsc);
                    $distribucionEscuelas[] = [
                        'escuela' => $nombreEscuela,
                        'cantidad' => $completadosEscuela,
                        'color' => $color
                    ];
                }
            }

            // Ordenar por cantidad descendente
            usort($distribucionEscuelas, function ($a, $b) {
                return $b['cantidad'] - $a['cantidad'];
            });

            return response()->json([
                'total' => $total,
                'completados' => $completados,
                'pendientes' => $pendientes,
                'notificados' => $notificados,
                'porEstado' => $porEstado,
                'tendenciaSemanal' => $tendenciaSemanal,
                'distribucionEscuelas' => $distribucionEscuelas,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Error al obtener datos de charts: ' . $e->getMessage()
            ], 500);
        }
    }

    private function getNombreEscuela($codEsc)
    {
        $nombresEscuelas = TEscuela::get()->mapWithKeys(function ($tEscuela) {
            return [$tEscuela->codigo => $tEscuela->desc_esc];
        });

        return $nombresEscuelas[$codEsc] ?? "Escuela {$codEsc}";
    }

    public function completeAndSave(FichaIngresante $fichaIngresante, CompleteAndSaveFichaIngresanteRequest $request)
    {
        $validated = $request->validated();

        try {
            DB::beginTransaction();

            $fichaIngresante->update([
                'completed_at' => now()
            ]);
            FichaIngresanteAlumno::create([
                'ficha_ingresante_id' => $fichaIngresante->id,
                ...$validated['ficha_alumno']
            ]);
            if (isset($validated['parientes'])) {
                foreach ($validated['parientes'] as $pariente) {
                    FichaIngresantePariente::create([
                        'ficha_ingresante_id' => $fichaIngresante->id,
                        ...$pariente
                    ]);
                }
            }

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            if (app()->isProduction()) {
                report($th);
                return response()->json([
                    'message' => 'No se pudo guardar la información'
                ]);
            }
            throw $th;
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateFichaIngresanteRequest $request, FichaIngresante $fichaIngresante)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(FichaIngresante $fichaIngresante)
    {
        Gate::authorize('delete', $fichaIngresante);

        $fichaIngresante->delete();

        return response()->json(null, 204);
    }
}
