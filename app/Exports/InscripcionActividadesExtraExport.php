<?php

namespace App\Exports;

use App\Models\InscripcionActividadExtra;
use App\Models\MCursoActExt;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\ShouldAutoSize;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;

class InscripcionActividadesExtraExport implements FromCollection, ShouldAutoSize, WithHeadings, WithMapping
{

    public function headings(): array
    {
        return [
            'ID',
            'Nummat',
            'Alumno',
            'Mail Inst',
            'Mail Pers',
            'Actividad',
            'Fecha Inicio',
            'Fecha Fin',
            'Hora Inicio',
            'Hora Fin',
            'Created At',
            'Updated At',
        ];
    }

    /**
     * @return \Illuminate\Support\Collection
     */
    public function collection()
    {
        $inscripciones = InscripcionActividadExtra::query()
            ->get();

        $clientes = MCliente::query()
            ->whereIn('nummat', $inscripciones->pluck('nummat'))
            ->get();

        $mCursoActExt = MCursoActExt::all();

        $inscripciones = $inscripciones->map(function ($inscripcion) use ($clientes, $mCursoActExt) {
            $cliente = $clientes->firstWhere('nummat', $inscripcion->nummat);
            $mCursoActExtItem = $mCursoActExt->firstWhere('id', $inscripcion->m_curso_act_ext_id);
            return (object) [
                ...$inscripcion->toArray(),
                'cliente' => $cliente,
                'm_curso_act_ext' => $mCursoActExtItem
            ];
        });


        return $inscripciones;
    }

    public function map($row): array
    {

        return [
            $row->id,
            $row->nummat,
            $row->cliente?->alumno,
            $row->cliente?->mail_inst,
            $row->cliente?->mail_pers,
            $row->m_curso_act_ext?->desc_act,
            $row->m_curso_act_ext?->fec_ini,
            $row->m_curso_act_ext?->fec_fin,
            $row->m_curso_act_ext?->hor_ini,
            $row->m_curso_act_ext?->hor_fin,
            $row->created_at,
            $row->updated_at,
        ];
    }
}
