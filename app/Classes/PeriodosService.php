<?php

namespace App\Classes;

use App\Models\TPeriodo;
use Illuminate\Support\Facades\DB;

class PeriodosService
{
    public static function periodoActual(bool $forceActive = false): TPeriodo
    {
        $periodo = TPeriodo::query()
            ->whereRaw('LENGTH(codper) = 6') //2025-1 o 2025-2
            ->latest('codper')
            ->when($forceActive, function ($query) {
                $query->where('estado', '=', 1);
            })
            ->firstOrFail();

        return $periodo;
    }

    public static function getPrevPeriodo(string $codPer, int $difference = -2): TPeriodo
    {
        $periodo = DB::connection('master_database')
            ->selectOne("select fn_calcular_semestre(?, ?) as codper", [$codPer, $difference]);

        if (empty($periodo)) {
            throw new \Exception('Periodo no encontrado');
        }

        return TPeriodo::where('codper', $periodo->codper)->firstOrFail();
    }
}
