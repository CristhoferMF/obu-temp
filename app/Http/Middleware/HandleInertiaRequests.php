<?php

namespace App\Http\Middleware;

use App\Models\InscripcionActividadExtra;
use App\Models\Solicitud;
use App\Models\TBeneficioBeca;
use App\Models\TBeneficioEscala;
use App\Models\TBeneficioMotivo;
use App\Models\TPeriodo;
use FcctpUsmp\MasterDatabase\Models\T\TEscuela;
use FcctpUsmp\MasterDatabase\Models\T\TSede;
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Illuminate\Queue\Jobs\Job;
use Illuminate\Support\Facades\DB;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        $user = $request->user();
        $user?->append('m_cliente');

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'env' => config('app.env'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $user,
                'can' => fn() => $user ? [
                    'solicitud' => [
                        'create' => $user->can('create', Solicitud::class),
                        'viewAny' => $user->can('viewAny', Solicitud::class),
                        'viewAnyOwn' => $user->can('viewAnyOwn', Solicitud::class),
                    ],
                    'inscripcion_actividad_extra' => [
                        'viewAny' => $user->can('viewAny', InscripcionActividadExtra::class),
                    ]
                ] : [],
            ],
            'sidebarOpen' => !$request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            ...$this->sharedDataTables(),
        ];
    }

    private function sharedDataTables()
    {
        return [
            'jobs' => DB::table('jobs')->get()->map(fn($job) => [...((array) $job), 'payload' => json_decode($job->payload)]),
            't_beneficio_beca' => cache()->remember(
                key: 'shared_t_beneficio_beca',
                ttl: 60 * 60 * 24,
                callback: fn() => TBeneficioBeca::query()->orderBy('cod_beca', 'asc')->get()
            ),
            't_escuela' => cache()->remember(
                key: 'shared_t_escuela',
                ttl: 60 * 60 * 24,
                callback: fn() => TEscuela::query()->orderBy('codigo', 'asc')->get()
            ),
            't_beneficio_escala' => cache()->remember(
                key: 'shared_t_beneficio_escala',
                ttl: 60 * 60 * 24,
                callback: fn() => TBeneficioEscala::query()->orderBy('cod_escala', 'asc')->get()
            ),
            't_beneficio_motivo' => cache()->remember(
                key: 'shared_t_beneficio_motivo',
                ttl: 60 * 60 * 24,
                callback: fn() => TBeneficioMotivo::query()->orderBy('cod_motivo', 'asc')->get()
            ),
            't_estado_civil' => cache()->remember(
                key: 'shared_t_estado_civil',
                ttl: 60 * 60 * 24,
                callback: fn() => DB::connection('master_database')->table('t_estado_civil')->select()->get()
            ),
            't_periodo' => cache()->remember(
                key: 'shared_t_periodo',
                ttl: -1,
                callback: function () {
                    $periodos = TPeriodo::query()
                        ->select('codper', 'abrev_codper', 'estado')
                        ->whereRaw('LENGTH(codper) = 6')
                        ->latest('codper')
                        ->distinct()
                        ->get();
                    return $periodos;
                }
            ),
            't_sede' => cache()->remember(
                key: 'shared_t_sede',
                ttl: 60 * 60 * 24,
                callback: fn() => TSede::query()
                    ->whereIn('cod_sede', [
                        TSede::COD_SEDE_COMAS,
                        TSede::COD_SEDE_LIMA,
                        TSede::COD_SEDE_STA_ANITA,
                    ])
                    ->orderBy('desc_sede', 'asc')->get()
            ),
        ];
    }
}
