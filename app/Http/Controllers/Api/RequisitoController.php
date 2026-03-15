<?php

namespace App\Http\Controllers\Api;

use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use App\Events\DocumentoSolicitado;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreRequisitoRequest;
use App\Mail\SolicitudObservada;
use App\Models\Observacion;
use App\Models\Requisito;
use App\Models\Solicitud;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

class RequisitoController extends Controller
{
    public function updateEstado(Request $request, Requisito $requisito)
    {
        $validated = $request->validate([
            'estado' => 'required|in:' . implode(',', array_keys(Requisito::estados())),
            'observacion' => 'nullable|string',
        ]);

        try {
            DB::beginTransaction();

            $requisito->update([
                'estado' => $validated['estado'],
            ]);
            if ($requisito->isEstadoObservado()) {
                $requisito->solicitud->update([
                    'estado' => Solicitud::ESTADO_OBSERVADO,
                ]);
            }
            if (str($validated['observacion'])->isNotEmpty()) {
                $tipo = $requisito->isEstadoObservado() ? Observacion::TIPO_REQUISITO_OBSERVADO : Observacion::TIPO_REQUISITO;
                Observacion::create([
                    'tipo' => $tipo,
                    'solicitud_id' => $requisito->solicitud_id,
                    'requisito_id' => $requisito->id,
                    'observacion' => $validated['observacion'],
                    'completed_at' => $requisito->isEstadoObservado() ? null : now(),
                ]);
            }
            if ($requisito->isEstadoObservado()) {
                // enviar correo
                Mail::to($requisito->solicitud->mCliente->mail_inst)
                    ->send(
                        new SolicitudObservada(
                            $requisito->solicitud,
                            $validated['observacion']
                        )
                    );
            }

            DB::commit();
            return response()->json($requisito);
        } catch (\Throwable $th) {
            DB::rollBack();
            if (app()->isLocal()) {
                throw $th;
            }
            report($th);
            return response()->json([
                'message' => 'Error al actualizar el requisito',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    public function store(StoreRequisitoRequest $request)
    {
        $validated = $request->validated();
        try {
            DB::beginTransaction();
            $requisito = Requisito::create([
                ...$validated,
                'rules' => AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
                'estado' => Requisito::ESTADO_ESPERA
            ]);
            $requisito->solicitud()->update([
                'estado' => Solicitud::ESTADO_ESPERA
            ]);
            DocumentoSolicitado::dispatch($requisito);
            DB::commit();
            return response()->json($requisito);
        } catch (\Throwable $th) {
            DB::rollBack();
            if (app()->isLocal()) {
                throw $th;
            }
            report($th);
            return response()->json([
                'message' => 'Error al crear el requisito',
                'error' => $th->getMessage()
            ], 500);
        }
    }
}
