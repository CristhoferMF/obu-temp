<?php

namespace App\Http\Controllers;

use App\Classes\TipoSolicitudesManager;
use App\Models\Candidato;
use Exception;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Validation\ValidationException;

class CandidatoController extends Controller
{
    public function index()
    {
        Gate::authorize('viewAny', Candidato::class);

        return inertia('candidatos/page');
    }

    public function create(Request $request, TipoSolicitudesManager $tipoSolicitudesManager)
    {
        Gate::authorize('create', Candidato::class);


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

        return inertia('candidatos/create/page', [
            'instances' => $instances
        ]);
    }

    public function import(Request $request)
    {
        Gate::authorize('create', Candidato::class);


        $request->validate([
            'sap_codperiodo' => 'required',
        ]);

        return inertia('candidatos/import/page', [
            'periodo' => request('sap_codperiodo'),
        ]);
    }

    public function storeImport(Request $request)
    {
        Gate::authorize('create', Candidato::class);

        $request->validate([
            'data' => 'required|array',
            'sap_codperiodo' => 'required',
        ]);

        try {
            DB::beginTransaction();

            $data = request('data');

            foreach ($data as $record) {
                $nummat = $record['nummat'] ?? null;
                if (empty($nummat)) {
                    $cliente = MCliente::where('dni', $record['dni'])
                        ->orWhere('ce', $record['dni'])->first();
                    if (empty($cliente)) {
                        throw ValidationException::withMessages([
                            'data' => sprintf('No se ha encontrado un cliente asociado al DNI o CE %s', $record['dni'])
                        ]);
                    }
                }
                Candidato::updateOrCreate(
                    [
                        'nummat' => $nummat ?: $cliente->nummat,
                        'codper' => request('sap_codperiodo'),
                    ],
                    [
                        'codalu' => '',
                        'alumno' => $record['alumno'],
                        'cod_esc' => $record['cod_esc'],
                        'cod_beca' => $record['cod_beca'],
                        'cod_motivo' => $record['cod_motivo'],
                    ]
                );
            }

            DB::commit();
        } catch (\Throwable $th) {
            DB::rollBack();
            if ($th instanceof ValidationException) {
                throw $th;
            }
            throw $th;
        }
    }
}
