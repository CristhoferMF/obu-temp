<?php

namespace App\Http\Controllers\Api;

use App\Exports\MClienteBeneficioExport;
use App\Http\Controllers\Controller;
use App\Models\MClienteBeneficio;
use App\Models\Solicitud;
use App\Models\TBeneficioBeca;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Maatwebsite\Excel\Facades\Excel;

class MClienteBeneficioController extends Controller
{

    public function datatable(Request $request)
    {
        Gate::authorize('viewAny', Solicitud::class);

        $periodo = $request->input('filters.codper');

        $query = MClienteBeneficio::query()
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
            ->when(request('filters.nummat'), function ($query) {
                $query->where('m_cliente_beneficio.nummat', request('filters.nummat'));
            })
            ->when($periodo, function ($query) use ($periodo) {
                $query->where('m_cliente_beneficio.codper', $periodo);
            });

        return datatables()->of($query)
            ->filter(function ($query) {
                $query->when(request('filters.cod_esc'), function ($query, $value) {
                    $query->where('m_cliente_beneficio.cod_esc', $value);
                });
                $query->when(request('filters.cod_beca'), function ($query, $value) {
                    $query->where('m_cliente_beneficio.cod_beca', $value);
                });
                $query->when(request('filters.cod_escala'), function ($query, $value) {
                    $query->where('m_cliente_beneficio.escala', $value);
                });
                $query->when(request('filters.cod_tipmot'), function ($query, $value) {
                    $query->where('t_beneficio_motivo.cod_tipmot', $value);
                });
                $query->when(request('filters.cod_descmot'), function ($query, $value) {
                    $query->where('t_beneficio_motivo.cod_descmot', $value);
                });
                $query->when(request('filters.cod_sede'), function ($query, $value) {
                    $query->where('m_cliente_beneficio.cod_sede', $value);
                });
                $query->when(request('filters.only_with_beneficio') == 'true', function ($query) {
                    $query->where('m_cliente_beneficio.cod_beca', '!=', TBeneficioBeca::COD_BECA_0000);
                });
            }, true)
            ->make(true);
    }

    public function export(Request $request)
    {
        Gate::authorize('viewAny', Solicitud::class);

        $request->validate(['sap_codperiodo' => 'required']);

        $periodo = request('sap_codperiodo');

        return Excel::download(new MClienteBeneficioExport($periodo), "beneficios-{$periodo}.xlsx");
    }

    public function update(Request $request, $id)
    {
        $beneficio = MClienteBeneficio::findOrFail($id);

        Gate::authorize('update', $beneficio);

        $request->validate([
            'cod_beca' => 'required',
            'cod_motivo' => 'required',
        ]);

        $beneficio->update([
            'cod_beca' => $request->input('cod_beca'),
            'cod_motivo' => $request->input('cod_motivo'),
        ]);

        return response()->json($beneficio);
    }
}
