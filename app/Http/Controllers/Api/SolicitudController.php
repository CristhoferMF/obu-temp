<?php

namespace App\Http\Controllers\Api;

use App\Classes\Core\CondicionNoCumplidaException;
use App\Classes\Core\TipoRequisito;
use App\Classes\Core\TipoSolicitud;
use App\Classes\PeriodosService;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use App\Events\DocumentoSolicitado;
use App\Events\SolicitudIniciada;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreRenovarSolicitudRequest;
use App\Http\Requests\StoreSolicitudRequest;
use App\Http\Requests\UpdateSolicitudRequest;
use App\Mail\SolicitudAprobada;
use App\Mail\SolicitudRechazada;
use App\Models\Observacion;
use App\Models\Requisito;
use App\Models\Solicitud;
use App\Models\TBeneficioMotivo;
use App\Rules\AdjuntoTipoRequisitoRule;
use App\Rules\TipoRequisitoRule;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use FcctpUsmp\MasterDatabase\Models\MClienteSemestre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use InvalidArgumentException;

class SolicitudController extends Controller
{
    public function datatable()
    {
        Gate::authorize('viewAny', Solicitud::class);

        // Conexión A - crear tabla temporal
        DB::statement("CREATE TEMPORARY TABLE tmp_t_beneficio_motivo (
            cod_motivo char(4) primary key,
            cod_tipmot char(2),
            tipo_motivo varchar(255),
            cod_descmot char(2),
            desc_motivo varchar(255)
        ) default character set utf8mb4 collate utf8mb4_unicode_ci");

        $data = TBeneficioMotivo::query()->select('cod_motivo', 'cod_tipmot', 'tipo_motivo', 'cod_descmot', 'desc_motivo')->get();
        DB::table('tmp_t_beneficio_motivo')->insert($data->toArray());

        // Conexión A - crear tabla temporal
        DB::statement("CREATE TEMPORARY TABLE tmp_m_cliente (
            nummat char(10) primary key,
            dni varchar(255),
            alumno varchar(255)
        ) default character set utf8mb4 collate utf8mb4_unicode_ci");

        $data = MCliente::query()
            ->select('nummat', 'dni', 'alumno')
            ->whereIn(
                'nummat',
                Solicitud::query()->select('nummat')->pluck('nummat')->unique()->values()->toArray()
            )->get();
        DB::table('tmp_m_cliente')->insert($data->toArray());

        $query = Solicitud::query()
            ->select('solicitudes.*', 'tipo_motivo', 'desc_motivo', 'tmp_m_cliente.*')
            ->join('tmp_t_beneficio_motivo', 'solicitudes.cod_motivo', '=', 'tmp_t_beneficio_motivo.cod_motivo')
            ->join('tmp_m_cliente', 'solicitudes.nummat', '=', 'tmp_m_cliente.nummat');

        return datatables()
            ->of($query)
            ->editColumn('cod_beca', fn($solicitud) => $solicitud->t_beneficio_beca->desc_beca)
            ->addColumn('can_update_estado', fn($solicitud) => Gate::check('updateEstado', $solicitud))
            ->filter(function ($query) {
                $query->when(request('filters.cod_tipmot'), function ($query, $value) {
                    $query->where('tmp_t_beneficio_motivo.cod_tipmot', $value);
                });
                $query->when(request('filters.cod_descmot'), function ($query, $value) {
                    $query->where('tmp_t_beneficio_motivo.cod_descmot', $value);
                });
            }, true)
            ->make(true);
    }

    public function alumnoDatatable(Request $request)
    {
        Gate::authorize('viewAnyOwn', Solicitud::class);

        // Conexión A - crear tabla temporal
        DB::statement("CREATE TEMPORARY TABLE tmp_t_beneficio_motivo (
            cod_motivo char(4) primary key,
            cod_tipmot char(2),
            tipo_motivo varchar(255),
            cod_descmot char(2),
            desc_motivo varchar(255)
        ) default character set utf8mb4 collate utf8mb4_unicode_ci");

        $data = TBeneficioMotivo::query()->select('cod_motivo', 'cod_tipmot', 'tipo_motivo', 'cod_descmot', 'desc_motivo')->get();
        DB::table('tmp_t_beneficio_motivo')->insert($data->toArray());

        $query = Solicitud::query()
            ->select('solicitudes.*', 'tipo_motivo', 'desc_motivo')
            ->where('solicitudes.nummat', $request->user()->num_mat)
            ->join('tmp_t_beneficio_motivo', 'solicitudes.cod_motivo', '=', 'tmp_t_beneficio_motivo.cod_motivo');

        return datatables()
            ->of($query)
            ->editColumn('cod_beca', fn($solicitud) => $solicitud->t_beneficio_beca->desc_beca)
            ->addColumn('can_update', fn($solicitud) => $request->user()->can('update', $solicitud))
            ->filter(function ($query) {
                $query->when(request('filters.cod_tipmot'), function ($query, $value) {
                    $query->where('tmp_t_beneficio_motivo.cod_tipmot', $value);
                });
                $query->when(request('filters.cod_descmot'), function ($query, $value) {
                    $query->where('tmp_t_beneficio_motivo.cod_descmot', $value);
                });
            }, true)
            ->make(true);
    }

    public function show(Solicitud $solicitud)
    {
        Gate::authorize('view', $solicitud);

        $solicitud->append([
            'm_cliente',
            't_beneficio_beca',
            't_beneficio_motivo',
        ]);
        $solicitud->load('requisitos');

        return response()->json($solicitud);
    }

    public function storeRenovar(StoreRenovarSolicitudRequest $request)
    {
        $validated = $request->validated();

        try {
            DB::beginTransaction();

            $user = $request->user();
            $nummat = $user->num_mat;
            if (empty($nummat)) {
                throw new InvalidArgumentException('El número de matrícula es requerido');
            }
            $requisitos = $validated['requisitos'];
            $tipoSolicitudClassName = $validated['tipoSolicitudClassName'];

            /** @var \App\Classes\Core\TipoSolicitud $tipoSolicitud */
            $tipoSolicitud = app($tipoSolicitudClassName);
            $tipoSolicitud->ensureCumpleCondicionesRenovacion(
                $nummat,
                $validated['codper']
            );

            $this->validateRequisitos($tipoSolicitud, $requisitos);

            $solicitud = Solicitud::createFromTipoSolicitud(
                nummat: $nummat,
                nivel: MClienteSemestre::query()->where('nummat', $nummat)->latest('codper')->first()->nivel ?? '',
                codper: $validated['codper'],
                tipoSolicitud: $tipoSolicitud,
                data: [
                    'comentarios_solicitud' => $validated['comentarios_solicitud'],
                    'tags' => [Solicitud::TAG_RENOVACION],
                ]
            );

            foreach ($requisitos as $key => $value) {
                /** @var \App\Classes\Core\TipoRequisito $tipoRequisito */
                $tipoRequisito = $tipoSolicitud->templateRequisitos()[$key];

                if ($tipoRequisito instanceof AdjuntoTipoRequisito) {
                    Requisito::create([
                        'solicitud_id' => $solicitud->id,
                        'className' => $tipoRequisito->className(),
                        'nombre' => $tipoRequisito->nombre(),
                        'descripcion' => $tipoRequisito->descripcion(),
                        'rules' => $tipoRequisito->rules(),
                        'file_path' => $value->store('requisitos'),
                        'file_name' => $value->getClientOriginalName(),
                    ]);
                }
            }

            SolicitudIniciada::dispatch($solicitud);
            DB::commit();

            return response()->json($solicitud, 201);
        } catch (\Illuminate\Validation\ValidationException $e) {
            DB::rollBack();
            throw $e;
        } catch (CondicionNoCumplidaException $e) {
            DB::rollBack();
            return response()->json([
                'message' => $e->getMessage(),
            ], 422);
        } catch (\Throwable $th) {
            DB::rollBack();
            if (app()->isLocal())
                throw $th;

            report($th);
            return response()->json([
                'message' => $th->getMessage(),
            ], 500);
        }
    }

    public function store(StoreSolicitudRequest $request)
    {
        $validated = $request->validated();
        try {
            DB::beginTransaction();

            $tipoSolicitudClassName = $validated['tipoSolicitudClassName'];

            /**
             * @var \App\Classes\Core\TipoSolicitud $tipoSolicitud
             */
            $tipoSolicitud = app($tipoSolicitudClassName);
            $tipoSolicitud->ensureCumpleCondicionesRenovacion(
                $validated['nummat'],
                $validated['codper']
            );

            $solicitud = Solicitud::createFromTipoSolicitud(
                nummat: $validated['nummat'],
                nivel: MClienteSemestre::query()->where('nummat', $validated['nummat'])->latest('codper')->first()->nivel ?? '',
                codper: $validated['codper'],
                tipoSolicitud: $tipoSolicitud,
                data: [
                    'comentarios_solicitud' => $validated['comentarios_solicitud'],
                    'tags' => [Solicitud::TAG_NUEVO],
                    'estado' => Solicitud::ESTADO_ESPERA,
                ]
            );

            foreach ($tipoSolicitud->templateRequisitos() as $tipoRequisito) {
                if ($tipoRequisito instanceof AdjuntoTipoRequisito) {
                    $solicitud->requisitos()->create([
                        'className' => $tipoRequisito->className(),
                        'nombre' => $tipoRequisito->nombre(),
                        'descripcion' => $tipoRequisito->descripcion(),
                        'rules' => $tipoRequisito->rules(),
                        'estado' => Requisito::ESTADO_ESPERA,
                    ]);
                }
                continue;
            }

            SolicitudIniciada::dispatch($solicitud);
            if ($requisito = $solicitud->requisitos()->first()) {
                if ($requisito->isTipoAdjunto()) {
                    DocumentoSolicitado::dispatch($requisito);
                }
            }

            DB::commit();

            return response()->json($solicitud, 201);
        } catch (CondicionNoCumplidaException $e) {
            DB::rollBack();
            return response()->json([
                'message' => $e->getMessage(),
            ], 422);
        } catch (\Throwable $th) {
            DB::rollBack();
            if (app()->isLocal())
                throw $th;

            report($th);
            return response()->json([
                'message' => $th->getMessage(),
            ], 500);
        }
    }

    public function update(UpdateSolicitudRequest $request, Solicitud $solicitud)
    {
        $validated = $request->validated();
        try {
            DB::beginTransaction();
            $solicitud->update([
                'estado' => Solicitud::ESTADO_EN_TRAMITE,
            ]);
            foreach ($validated['requisitos'] as ['id' => $id, 'value' => $value]) {
                $requisito = Requisito::findOrFail($id);
                $this->validateRequisito(
                    rules: $requisito->rules,
                    className: $requisito->className, // database
                    file: $value,
                );
                if ($requisito->isTipoAdjunto()) {
                    $requisito->update([
                        'file_path' => $value->store('requisitos'),
                        'file_name' => $value->getClientOriginalName(),
                    ]);
                }
                $requisito->update([
                    'estado' => Requisito::ESTADO_POR_VALIDAR,
                ]);
                $requisito->observaciones()
                    ->where([
                        'completed_at' => null,
                    ])
                    ->update(['completed_at' => now()]);
            }
            DB::commit();
            return response()->json($solicitud);
        } catch (\Throwable $th) {
            DB::rollBack();

            if (app()->isLocal())
                throw $th;

            report($th);
            return response()->json([
                'message' => $th->getMessage(),
            ], 500);
        }
    }

    public function updateEstado(Request $request, Solicitud $solicitud)
    {
        Gate::authorize('updateEstado', $solicitud);

        $validated = $request->validate([
            'estado' => 'required|in:' . implode(',', [Solicitud::ESTADO_APROBADO, Solicitud::ESTADO_RECHAZADO]),
            'observacion' => 'nullable|string',
        ]);

        try {
            DB::beginTransaction();
            $solicitud->update([
                'estado' => $validated['estado'],
                'finalizado_at' => now(),
            ]);

            if (!empty($validated['observacion'])) {
                $tipo = [
                    Solicitud::ESTADO_APROBADO => Observacion::TIPO_SOLICITUD_APROBADA,
                    Solicitud::ESTADO_RECHAZADO => Observacion::TIPO_SOLICITUD_RECHAZADA,
                ][$solicitud->estado] ?? null;
                $solicitud->observaciones()->create([
                    'tipo' => $tipo,
                    'observacion' => $validated['observacion'],
                    'completed_at' => now(),
                ]);
            }
            if ($solicitud->estado === Solicitud::ESTADO_APROBADO) {
                Mail::to($solicitud->mCliente->mail_inst)->send(
                    new SolicitudAprobada(
                        $solicitud,
                        $validated['observacion']
                    )
                );
            }
            if ($solicitud->estado === Solicitud::ESTADO_RECHAZADO) {
                Mail::to($solicitud->mCliente->mail_inst)->send(
                    new SolicitudRechazada(
                        $solicitud,
                        $validated['observacion']
                    )
                );
            }
            DB::commit();
            return response()->json($solicitud);
        } catch (\Throwable $th) {
            DB::rollBack();
            if (app()->isLocal()) {
                throw $th;
            }
            report($th);

            return response()->json([
                'message' => 'Error al actualizar el estado de la solicitud',
            ], 500);
        }
    }

    public function destroy(Solicitud $solicitud)
    {
        $solicitud->delete();

        return response()->json(null, 204);
    }

    private function validateRequisito(string $rules, string $className, $file): void
    {
        Validator::make(
            data: [
                'value' => $file,
                'className' => $className,
                'rules' => $rules,
            ],
            rules: ['value' => new TipoRequisitoRule]
        )->validate();
    }
    private function validateRequisitos(TipoSolicitud $tipoSolicitud, array $requisitos): void
    {
        foreach ($requisitos as $key => $value) {
            /** @var \App\Classes\Core\TipoRequisito $tipoRequisito */
            $tipoRequisito = $tipoSolicitud->templateRequisitos()[$key];
            $this->validateRequisito(
                rules: method_exists($tipoRequisito, 'rules') ? $tipoRequisito->rules() : '',
                className: $tipoRequisito->className(),
                file: $value,
            );
        }
    }
}
