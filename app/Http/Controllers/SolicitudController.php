<?php

namespace App\Http\Controllers;

use App\Classes\PeriodosService;
use App\Classes\TipoSolicitudesManager;
use App\Http\Requests\StoreSolicitudRequest;
use App\Http\Requests\UpdateSolicitudRequest;
use App\Models\Candidato;
use App\Models\Solicitud;
use App\Models\TPeriodo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;

class SolicitudController extends Controller
{
    public function __construct(
        protected TipoSolicitudesManager $tipoSolicitudesManager
    ) {
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        Gate::authorize('viewAny', Solicitud::class);

        return Inertia::render('solicitudes/index');
    }

    public function create(Request $request, TipoSolicitudesManager $tipoSolicitudesManager)
    {
        Gate::authorize('create', Solicitud::class);

        if (false === $request->user()->is_admin)
            abort(403);

        $instances = collect($tipoSolicitudesManager->instances(onlyRenovar: false))
            ->map(fn($instance) => $instance->toArray(includeTBeneficioMotivo: true))
            ->groupBy('tBeneficioMotivo.cod_tipmot')
            ->map(fn($instances) => [
                'tipo_motivo' => [
                    'cod_tipmot' => $instances->first()['tBeneficioMotivo']['cod_tipmot'],
                    'tipo_motivo' => $instances->first()['tBeneficioMotivo']['tipo_motivo']
                ] ?? [],
                'instances' => $instances,
            ])
            ->values();

        return Inertia::render('solicitudes/create/index', [
            'instances' => $instances,
        ]);
    }

    public function alumno()
    {
        Gate::authorize('viewAnyOwn', Solicitud::class);

        return Inertia::render('solicitudes/alumno');
    }



    /**
     * Show the form for creating a new resource.
     */
    public function renovar(Request $request)
    {
        Gate::authorize('create', Solicitud::class);

        $nummat = $request->user()->num_mat;

        try {
            $periodo = PeriodosService::periodoActual();
        } catch (\Throwable $th) {
            if (app()->isLocal()) {
                throw $th;
            }
            report($th);
            return Inertia::render('solicitudes/error', [
                'periodo' => new TPeriodo,
                'action' => 'renovar',
                'message' => "Error al obtener el periodo actual.",
            ]);
        }

        $candidato = Candidato::where('nummat', $nummat)
            ->where('codper', $periodo->codper)
            ->first();

        if (empty($candidato)) {
            return Inertia::render('solicitudes/error', [
                'periodo' => $periodo,
                'action' => 'renovar',
                'message' => "Usted no es un candidato para renovar beneficios para el periodo {$periodo->codper}.",
            ]);
        }

        $solicitud = Solicitud::firstByNummatAndCodper($nummat, $periodo->codper);

        if ($solicitud) {
            $solicitud->append('m_cliente', 't_beneficio_beca', 't_beneficio_motivo');
            return Inertia::render('solicitudes/already_exists', [
                'periodo' => $periodo,
                'solicitud' => $solicitud,
            ]);
        }

        $tipoSolicitud = $this->tipoSolicitudesManager->findByCodMotivo(
            codMotivo: $candidato->cod_motivo,
            codBeca: $candidato->cod_beca
        );
        $condiciones = $tipoSolicitud->condicionesRenovacion();
        if (count($condiciones)) {
            foreach ($condiciones as $condicion) {
                $condicion = new $condicion($nummat, $periodo->codper);
                if (false === $condicion->cumple()) {
                    return Inertia::render('solicitudes/error', [
                        'periodo' => $periodo,
                        'action' => 'renovar',
                        'tBeneficioMotivo' => $tipoSolicitud->tBeneficioMotivo(),
                        'tBeneficioBeca' => $tipoSolicitud->tBeneficioBeca(),
                        'message' => $condicion::errorMessage(),
                    ]);
                }
            }
        }
        $tipoSolicitudPrimitives = $tipoSolicitud->toArray();
        $tipoSolicitudPrimitives['tBeneficioMotivo'] = $tipoSolicitud->tBeneficioMotivo();
        $tipoSolicitudPrimitives['requisitos'] = array_map(fn($requisito) => $requisito->toArray(), $tipoSolicitud->templateRequisitos());
        return Inertia::render('solicitudes/renovar', [
            'periodo' => $periodo,
            'tipoSolicitud' => $tipoSolicitudPrimitives,
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(Solicitud $solicitud, Request $request)
    {
        Gate::authorize('viewAdmin', $solicitud);

        $solicitud->append('m_cliente', 't_beneficio_beca', 't_beneficio_motivo', 'periodo');

        return Inertia::render('solicitudes/show', [
            'solicitud' => $solicitud,
            'requisitos' => fn() => $solicitud->requisitos()->get(),
            'observaciones' => fn() => $solicitud->observaciones()->get(),
            'canUpdateEstado' => $request->user()->can('updateEstado', $solicitud),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Solicitud $solicitud, Request $request)
    {
        Gate::authorize('update', $solicitud);

        $solicitud->append('m_cliente', 't_beneficio_beca', 't_beneficio_motivo', 'periodo');

        return Inertia::render('solicitudes/edit', [
            'solicitud' => $solicitud,
            'requisitos' => fn() => $solicitud->requisitos()->get()
                ->map(fn($requisito) => [
                    ...$requisito->toArray(),
                    'can_update' => $request->user()->can('update', $requisito)
                ]),
            'observaciones' => fn() => $solicitud->observaciones()->get(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateSolicitudRequest $request, Solicitud $solicitud)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Solicitud $solicitud)
    {
        //
    }
}
