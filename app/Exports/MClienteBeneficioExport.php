<?php

namespace App\Exports;

use App\Models\MClienteBeneficio;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class MClienteBeneficioExport implements FromQuery, ShouldAutoSize, WithHeadings, WithMapping
{

    public function __construct(
        protected string $periodo
    ) {
    }

    public function query()
    {
        return MClienteBeneficio::query()
            ->select(
                'm_cliente_beneficio.*',
                'm_cliente.alumno',
                't_escuela.desc_esc',
                't_beneficio_beca.desc_beca',
                't_beneficio_motivo.tipo_motivo',
                't_beneficio_motivo.desc_motivo'
            )
            ->join('m_cliente', 'm_cliente_beneficio.nummat', 'm_cliente.nummat')
            ->join('t_escuela', 'm_cliente_beneficio.cod_esc', 't_escuela.codigo')
            ->join('t_beneficio_beca', 'm_cliente_beneficio.cod_beca', 't_beneficio_beca.cod_beca')
            ->join('t_beneficio_motivo', 'm_cliente_beneficio.cod_motivo', 't_beneficio_motivo.cod_motivo')
            ->condMatCanRenovar()
            ->sedes()
            ->where("codper", $this->periodo);
    }

    public function headings(): array
    {
        return [
            "id",
            "nummat",
            "alumno",
            "desc_esc",
            "escala",
            "cod_beca",
            'desc_beca',
            "cod_motivo",
            'tipo_motivo',
            'desc_motivo',
            "nro_doc_beca",
            "fec_doc_beca",
            "prom_sem",
            "prom_gen",
            "nro_cred_mat",
            "nro_cur_mat",
            "nro_cur_apr",
            "nro_cur_des",
            "codper",
            "nivel",
            "cond_mat",
        ];
    }

    /**
     * @param MClienteBeneficio $model
     * @return array
     */
    public function map($model): array
    {
        return [
            $model->id,
            $model->nummat,
            $model->alumno,
            $model->desc_esc,
            $model->escala,
            $model->cod_beca,
            $model->desc_beca,
            $model->cod_motivo,
            $model->tipo_motivo,
            $model->desc_motivo,
            $model->nro_doc_beca,
            $model->fec_doc_beca,
            $model->prom_sem,
            $model->prom_gen,
            $model->nro_cred_mat,
            $model->nro_cur_mat,
            $model->nro_cur_apr,
            $model->nro_cur_des,
            $model->codper,
            $model->nivel,
            $model->cond_mat,
        ];
    }
}
