<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class MClienteController extends Controller
{
    public function search(Request $request)
    {
        $request->validate([
            'search' => 'required|string',
            'size' => 'nullable|integer',
            'offset' => 'nullable|integer',
        ]);

        $search = $request->search;

        $clientes = MCliente::query()
            ->where(fn($query) => $query
                ->orWhere('alumno', 'like', '%' . $search . '%')
                ->orWhere('dni', 'like', '%' . $search . '%')
                ->orWhere('nummat', 'like', '%' . $search . '%')
                ->orWhere('ce', 'like', '%' . $search . '%')
                ->orWhere('mail_inst', 'like', '%' . $search . '%')
                ->orWhere('mail_pers', 'like', '%' . $search . '%'))
            ->offset($request->offset ?? 0)
            ->limit($request->size ?? 10)
            ->orderBy('alumno')
            ->select()
            ->addSelect(
                DB::connection('master_database')->raw("
                (
                    SELECT mcs.codalu
                    FROM m_cliente_semestre mcs
                    WHERE mcs.nummat = m_cliente.nummat
                    ORDER BY mcs.codper DESC
                    LIMIT 1
                ) AS codalu
            "),
                DB::connection('master_database')->raw("(
                SELECT mcs.cod_esc
                FROM m_cliente_semestre mcs
                WHERE mcs.nummat = m_cliente.nummat
                ORDER BY mcs.codper DESC
                LIMIT 1
            ) AS cod_esc")
            )
            ->get();

        return response()->json($clientes);
    }
}
