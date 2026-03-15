<?php

namespace App\Exports;

use App\Http\Controllers\Api\CandidatoController;
use App\Models\Candidato;
use App\Models\MClienteBeneficio;
use App\Models\TBeneficioBeca;
use App\Models\TBeneficioMotivo;
use FcctpUsmp\MasterDatabase\Models\T\TEscuela;
use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class CandidatosExport implements FromQuery, ShouldAutoSize, WithHeadings, WithMapping
{
    private $builder;
    public function __construct(
        protected string $codper
    ) {
    }


    public function query()
    {
        if ($this->builder) {
            return $this->builder;
        }

        $candidatosBuilder = Candidato::query()
            ->where('codper', $this->codper);
        CandidatoController::generateTmpMCliente($candidatosBuilder);

        $this->builder = (clone $candidatosBuilder)
            ->select('candidatos.*', 'tmp_m_cliente.*')
            ->join('tmp_m_cliente', 'candidatos.nummat', '=', 'tmp_m_cliente.nummat');

        return $this->builder;
    }

    public function headings(): array
    {
        return [
            'ID',
            'Num Matricula',
            'Alumno',
            'Correo institucional',
            'Correo personal',
            'Escuela',
            'Beca',
            'Reglamento',
            'Motivo',
            'Periodo',
            'Fecha de creación',
            'Fecha de actualización',
            'Último periodo matriculado',
            'Cod Alumno',
            'Promedio semestral',
            'Promedio general',
            'Creditos matriculados',
            'Cursos matriculados',
            'Cursos aprobados',
            'Cursos desaprobados',
        ];
    }

    private function getMClienteBeneficio()
    {
        return MClienteBeneficio::query()
            ->whereIn('nummat', $this->query()->pluck('nummat'))
            ->where('cond_mat', 'MT')
            ->whereRaw('codper = (
                    SELECT MAX(m2.codper)
                    FROM m_cliente_beneficio m2
                    WHERE m2.nummat = m_cliente_beneficio.nummat
                    AND m2.cond_mat = "MT"
            )')
            ->select()
            ->addSelect(
                DB::connection('master_database')->raw(
                    '(SELECT codalu FROM m_cliente_semestre WHERE nummat = m_cliente_beneficio.nummat AND codper = m_cliente_beneficio.codper LIMIT 1) as codalu'
                )
            )
            ->get();

    }

    public function map($row): array
    {
        $cliente = $this->getMClienteBeneficio()->where('nummat', $row->nummat)->first();

        return [
            $row->id,
            $row->nummat,
            $row->alumno,
            $row->mail_inst,
            $row->mail_pers,
            TEscuela::searchByCodigo($row->cod_esc)?->desc_esc,
            cache()->remember('beneficio_beca_' . $row->cod_beca, 60 * 60 * 24, function () use ($row) {
                return TBeneficioBeca::where('cod_beca', $row->cod_beca)->first();
            })?->desc_beca,
            cache()->remember('beneficio_motivo_' . $row->cod_motivo, 60 * 60 * 24, function () use ($row) {
                return TBeneficioMotivo::where('cod_motivo', $row->cod_motivo)->first();
            })?->tipo_motivo,
            cache()->remember('beneficio_motivo_' . $row->cod_motivo, 60 * 60 * 24, function () use ($row) {
                return TBeneficioMotivo::where('cod_motivo', $row->cod_motivo)->first();
            })?->desc_motivo,
            $row->codper,
            $row->created_at,
            $row->updated_at,
            $cliente?->codper,
            (string) $cliente?->codalu,
            (string) $cliente?->prom_sem,
            (string) $cliente?->prom_gen,
            (string) $cliente?->nro_cred_mat,
            (string) $cliente?->nro_cur_mat,
            (string) $cliente?->nro_cur_apr,
            (string) $cliente?->nro_cur_des,
        ];
    }
}
