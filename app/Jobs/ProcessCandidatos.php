<?php

namespace App\Jobs;

use App\Classes\Condiciones\PerteneceTercioSuperior;
use App\Classes\Condiciones\PromSemestralMayor14;
use App\Classes\Core\CondicionNoCumplidaException;
use App\Classes\PeriodosService;
use App\Classes\TipoSolicitud\Ley\DeportistaFEDUP;
use App\Classes\TipoSolicitud\Ley\DeportistaIPD;
use App\Classes\TipoSolicitud\OfertaPostulantes\TercioSuperiorV1;
use App\Classes\TipoSolicitud\OfertaPostulantes\TercioSuperiorV2;
use App\Classes\TipoSolicitud\RendimientoAcademico\PrimerPuesto;
use App\Classes\TipoSolicitud\RendimientoAcademico\SegundoPuesto;
use App\Classes\TipoSolicitud\RendimientoAcademico\TercerPuesto;
use App\Classes\TipoSolicitudesManager;
use App\Models\Candidato;
use App\Models\MClienteBeneficio;
use App\Models\TBeneficioBeca;
use FcctpUsmp\MasterDatabase\Models\MClienteSemestre;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ProcessCandidatos implements ShouldQueue
{
    use Queueable;

    public $timeout = 60 * 60;

    protected TipoSolicitudesManager $tipoSolicitudesManager;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public string $codper
    ) {
        $this->tipoSolicitudesManager = app(TipoSolicitudesManager::class);
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {

        $notRendimiento = fn($query, string $column = 'cod_motivo') => $query
            ->whereNotIn(
                $column,
                collect([
                    PrimerPuesto::class,
                    SegundoPuesto::class,
                    TercerPuesto::class,
                    DeportistaFEDUP::class,
                    DeportistaIPD::class
                ])->map(fn($tipo) => (new $tipo)->codMotivo())->toArray()
            );

        $joinLatestBeneficios = fn($join, array $periodos) =>
            $join->on('prev.nummat', '=', 'm_cliente_beneficio.nummat')
                ->where('prev.codper', function ($sub) use ($periodos, $notRendimiento) {
                    $sub->selectRaw('MAX(sub.codper)')
                        ->from('m_cliente_beneficio as sub')
                        ->where(fn($query) => $notRendimiento($query, 'sub.cod_motivo'))
                        ->whereColumn('sub.nummat', 'm_cliente_beneficio.nummat')
                        ->whereNot('sub.cod_beca', TBeneficioBeca::COD_BECA_0000)
                        ->whereIn('sub.codper', $periodos);
                });

        $whereNotPorEgresar = fn($query) => $query
            ->where(function ($query) {
                $query->whereExists(fn($query) => $query->from('m_cliente_semestre')
                    ->whereColumn('m_cliente_semestre.nummat', 'm_cliente_beneficio.nummat'))
                    ->whereNotExists(function ($sub) {
                        $sub->from('m_cliente_semestre')
                            ->whereColumn('m_cliente_semestre.nummat', 'm_cliente_beneficio.nummat')
                            ->where('m_cliente_semestre.ciclo', 10);
                    });
            });


        $periodoAnterior = PeriodosService::getPrevPeriodo($this->codper);
        [$year] = explode('-', $periodoAnterior->codper);
        $periodos = [];
        $i = 0;
        while ($i < 10) {
            $periodos[] = $year . '-2';
            $periodos[] = $year . '-1';
            $year--;
            $i++;
        }

        $steps = 2;
        $periodos = array_slice($periodos, array_search($periodoAnterior->codper, $periodos) + 1, $steps);

        $candidatosPeriodoAnterior =
            MClienteBeneficio::query()
                ->where('m_cliente_beneficio.codper', $periodoAnterior->codper)
                ->where('m_cliente_beneficio.nivel', 'PREGRADO')
                ->whereIn('m_cliente_beneficio.cond_mat', ['MT', 'RC'])
                ->where($whereNotPorEgresar)
                ->join('m_cliente_beneficio as prev', fn($join) => $joinLatestBeneficios($join, [$periodoAnterior->codper, ...$periodos]))
                ->join('m_cliente', 'm_cliente.nummat', '=', 'm_cliente_beneficio.nummat')
                ->select("*")
                ->addSelect(
                    DB::connection('master_database')->raw(
                        '(SELECT codalu FROM m_cliente_semestre WHERE nummat = m_cliente_beneficio.nummat AND codper = m_cliente_beneficio.codper LIMIT 1) as codalu'
                    )
                )
                ->get();

        $candidatosNoMatriculados = MClienteBeneficio::query()
            ->distinct()
            ->where(fn($query) => $notRendimiento($query, 'm_cliente_beneficio.cod_motivo'))
            ->where('m_cliente_beneficio.nivel', 'PREGRADO')
            ->whereIn('m_cliente_beneficio.codper', $periodos)
            ->where($whereNotPorEgresar)
            ->whereNotIn('m_cliente_beneficio.nummat', function ($sub) use ($periodoAnterior) {
                $sub->select('nummat')
                    ->from('m_cliente_beneficio')
                    ->where('codper', $periodoAnterior->codper);
            })
            ->join('m_cliente_beneficio as prev', fn($join) => $joinLatestBeneficios($join, $periodos))
            ->join('m_cliente', 'm_cliente.nummat', '=', 'm_cliente_beneficio.nummat')
            ->select('prev.*', 'm_cliente.*')
            ->addSelect(
                DB::connection('master_database')->raw(
                    '(SELECT codalu FROM m_cliente_semestre WHERE nummat = m_cliente_beneficio.nummat AND codper = m_cliente_beneficio.codper LIMIT 1) as codalu'
                )
            )
            ->get();

        Candidato::where('codper', $this->codper)->delete();

        foreach ($candidatosPeriodoAnterior as $beneficio) {

            FilterCandidato::dispatch(
                $this->codper,
                $beneficio->nummat,
                $beneficio->cod_motivo,
                $beneficio->cod_beca,
                $periodoAnterior->codper,
                $beneficio->cod_esc,
                $beneficio->alumno,
                $beneficio->codalu
            );

        }
        foreach ($candidatosNoMatriculados as $beneficio) {
            FilterCandidato::dispatch(
                $this->codper,
                $beneficio->nummat,
                $beneficio->cod_motivo,
                $beneficio->cod_beca,
                $periodoAnterior->codper,
                $beneficio->cod_esc,
                $beneficio->alumno,
                $beneficio->codalu
            );
        }

    }
}
