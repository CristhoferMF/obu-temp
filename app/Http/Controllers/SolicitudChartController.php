<?php

namespace App\Http\Controllers;

use App\Models\Solicitud;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Gate;

class SolicitudChartController extends Controller
{
    public function codBeca(Request $request)
    {
        Gate::authorize("viewChart", Solicitud::class);

        $request->validate([
            'codper' => 'required|string',
        ]);

        $becas = Solicitud::query()
            ->selectRaw('cod_beca, count(*) as cantidad')
            ->where('codper', $request->codper)
            ->groupBy('cod_beca')
            ->get();

        return response()->json($becas);
    }

    public function kpi(Request $request)
    {
        Gate::authorize("viewChart", Solicitud::class);

        $request->validate([
            'codper' => 'required|string',
        ]);

        $kpis = Solicitud::query()
            ->selectRaw('estado, count(*) as cantidad')
            ->where('codper', $request->codper)
            ->groupBy('estado')
            ->get();

        return response()->json($kpis);
    }

    public function tendenciaMensual(Request $request)
    {
        Gate::authorize("viewChart", Solicitud::class);

        $request->validate([
            'codper' => 'required|string',
        ]);
        // 1. Definir la estructura base del año (Enero a Diciembre del año actual)
        $targetYear = explode('-', $request->codper)[0];
        $baseData = [];

        // Generar la serie completa de 12 meses
        for ($i = 1; $i <= 12; $i++) {
            $date = Carbon::create($targetYear, $i, 1);

            // Usar el mismo formato que la base de datos para la clave
            $monthKey = $date->format('M Y');

            $baseData[$monthKey] = [
                'mes' => $monthKey,
                'count' => 0,
            ];
        }
        // 2. Ejecutar la consulta SQL para obtener los datos existentes
        $tendenciaMensual = Solicitud::query()
            ->selectRaw("DATE_FORMAT(iniciado_at, '%b %Y') AS mes,
                COUNT(id) AS count") // Solo necesitas 'mes' y 'count'
            ->whereYear('iniciado_at', $targetYear) // Filtrar por el año
            ->groupByRaw("mes")
            ->get();

        // 3. Fusionar la consulta con los datos base
        foreach ($tendenciaMensual as $solicitud) {
            $monthKey = $solicitud->mes;

            // Si el mes existe en la base (que debería), actualiza el conteo.
            if (isset($baseData[$monthKey])) {
                $baseData[$monthKey]['count'] = (int) $solicitud->count;
            }
        }

        // 4. Convertir el array asociativo de vuelta a un array indexado (para JSON/Recharts)
        $datosFinales = array_values($baseData);

        // Devolver la respuesta a tu frontend de React
        return response()->json($datosFinales);

    }
}
