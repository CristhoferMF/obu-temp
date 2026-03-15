<?php

namespace App\Http\Controllers\Api;

use App\Classes\Core\CondicionNoCumplidaException;
use App\Classes\PeriodosService;
use App\Classes\TipoSolicitud\Ley\B50\DeportistaFEDUP;
use App\Classes\TipoSolicitud\Ley\B50\DeportistaIPD;
use App\Classes\TipoSolicitud\RendimientoAcademico\PrimerPuesto;
use App\Classes\TipoSolicitud\RendimientoAcademico\SegundoPuesto;
use App\Classes\TipoSolicitud\RendimientoAcademico\TercerPuesto;
use App\Classes\TipoSolicitudesManager;
use App\Exports\CandidatosExport;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreCandidatoRequest;
use App\Jobs\ProcessCandidatos;
use App\Models\Candidato;
use App\Models\MClienteBeneficio;
use App\Models\TBeneficioBeca;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use FcctpUsmp\MasterDatabase\Models\T\TEscuela;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Maatwebsite\Excel\Facades\Excel;
use function Laravel\Prompts\select;

class CandidatoController extends Controller
{
    public function datatable(Request $request)
    {
        Gate::authorize('viewAny', Candidato::class);

        $request->validate([
            'sap_codperiodo' => 'required'
        ]);

        $candidatosBuilder = Candidato::query()
            ->where('codper', request('sap_codperiodo'));
        CandidatoController::generateTmpMCliente($candidatosBuilder);

        $datatableBuilder = (clone $candidatosBuilder)
            ->select('candidatos.*', 'tmp_m_cliente.*')
            ->join('tmp_m_cliente', 'candidatos.nummat', '=', 'tmp_m_cliente.nummat');

        return datatables()
            ->of($datatableBuilder)
            ->filter(function ($query) {
                if (request('filters.cod_beca')) {
                    $query->where('cod_beca', request('filters.cod_beca'));
                }
                if (request('filters.cod_esc')) {
                    $query->where('cod_esc', request('filters.cod_esc'));
                }
                $cod_motivo = request('filters.cod_tipmot') . request('filters.cod_descmot');
                if ($cod_motivo) {
                    $query->whereLike('cod_motivo', $cod_motivo . "%");
                }
            }, true)
            ->editColumn('cod_esc', function (Candidato $candidato) {
                return TEscuela::searchByCodigo($candidato->cod_esc)?->desc_esc;
            })
            ->make(true);

    }

    public static function generateTmpMCliente(Builder $builder)
    {
        DB::statement("CREATE TEMPORARY TABLE tmp_m_cliente (
            nummat char(12) primary key,
            alumno varchar(255),
            mail_inst varchar(255),
            mail_pers varchar(255)
        ) default character set utf8mb4 collate utf8mb4_unicode_ci");

        $numerosMatricula = (clone $builder)->select('nummat')->pluck('nummat')->unique()->values()->toArray();

        $data = MCliente::query()->select('nummat', 'alumno', 'mail_inst', 'mail_pers')
            ->whereIn('nummat', $numerosMatricula)->get();
        DB::table('tmp_m_cliente')->insert($data->toArray());
    }

    public function generate(Request $request)
    {
        Gate::authorize('viewAny', Candidato::class);

        $request->validate([
            'codper' => 'required'

        ]);

        ProcessCandidatos::dispatch($request->codper);

        return response()->json([
            'status' => 'dispatched'
        ]);
    }

    public function destroy(Candidato $candidato)
    {
        Gate::authorize('delete', $candidato);

        $candidato->delete();

        return response()->json(status: 204);
    }

    public function export(Request $request)
    {
        Gate::authorize('viewAny', Candidato::class);

        $request->validate([
            'codper' => ['required', 'string'],
        ]);

        return Excel::download(new CandidatosExport($request->codper), 'candidatos.xlsx');
    }

    public function store(StoreCandidatoRequest $request)
    {
        $validatedBody = $request->validated();

        $candidato = Candidato::create($validatedBody);

        return response()->json($candidato);
    }
}
