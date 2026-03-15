<?php

namespace App\Http\Controllers;

use App\Classes\PeriodosService;
use FcctpUsmp\MasterDatabase\Models\T\TSede;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActividadesExtracurricularesController extends Controller
{
    public function create()
    {
        $periodoActual = PeriodosService::periodoActual(forceActive: true);
        $matriculado = DB::connection('master_database')
            ->table('m_temp_matricula')
            ->where([
                'codper' => $periodoActual?->codper,
                'estado' => '1',
                'condicion' => '1',
            ])
            ->whereIn('cod_sede', [TSede::COD_SEDE_LIMA, TSede::COD_SEDE_COMAS, TSede::COD_SEDE_STA_ANITA])
            ->where('nummat', auth()->user()->num_mat)
            ->first();

        if (empty($matriculado)) {
            return inertia('actividades_extracurriculares/errors/no-matriculado');
        }

        return inertia('actividades_extracurriculares/index/page', [
            'matriculado' => $matriculado
        ]);
    }

    public function index()
    {
        return redirect()->route('actividades-extracurriculares.create');
    }
}
