<?php

namespace App\Http\Controllers;

use App\Exports\InscripcionActividadesExtraExport;
use App\Http\Requests\StoreInscripcionActividadExtraRequest;
use App\Http\Requests\UpdateInscripcionActividadExtraRequest;
use App\Mail\InscripcionActividadExtraCreated;
use App\Models\InscripcionActividadExtra;
use App\Models\MCursoActExt;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Mail;
use Maatwebsite\Excel\Facades\Excel;

class InscripcionActividadExtraController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $inscripciones = InscripcionActividadExtra::query()
            ->when(auth()->user()->is_alumno, fn($query) => $query->where('nummat', auth()->user()->num_mat))
            ->get();

        return response()->json($inscripciones);
    }

    public function admin()
    {
        Gate::authorize('viewAny', InscripcionActividadExtra::class);

        $inscripciones = InscripcionActividadExtra::query()
            ->get();

        $clientes = MCliente::query()
            ->whereIn('nummat', $inscripciones->pluck('nummat'))
            ->get();

        $mCursoActExt = MCursoActExt::all();

        $inscripciones = $inscripciones->map(function ($inscripcion) use ($clientes, $mCursoActExt) {
            $cliente = $clientes->firstWhere('nummat', $inscripcion->nummat);
            $mCursoActExtItem = $mCursoActExt->firstWhere('id', $inscripcion->m_curso_act_ext_id);
            return [
                ...$inscripcion->toArray(),
                'cliente' => $cliente,
                'm_curso_act_ext' => $mCursoActExtItem
            ];
        });


        return inertia('inscripcion_actividad_extra/admin/page', [
            'inscripciones' => $inscripciones,
            'mCursoActExt' => $mCursoActExt
        ]);
    }

    public function exportResults()
    {
        Gate::authorize('viewAny', InscripcionActividadExtra::class);

        return Excel::download(new InscripcionActividadesExtraExport(), 'inscripciones_actividades_extra.xlsx');
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreInscripcionActividadExtraRequest $request)
    {
        $validated = $request->validated();

        $conection = DB::connection('master_database');
        $conectionDefault = DB::connection();
        try {
            $conection->beginTransaction();
            $conectionDefault->beginTransaction();
            $inscripcion = InscripcionActividadExtra::create([
                ...$validated,
                'nummat' => auth()->user()->num_mat,
                'alumno' => auth()->user()->name
            ]);

            $cliente = MCliente::query()
                ->where('nummat', $inscripcion->nummat)
                ->first();

            if (!$cliente) {
                throw new \Exception('Cliente no encontrado');
            }

            if (isset($cliente->mail_inst)) {
                Mail::to($cliente->mail_inst)->send(
                    new InscripcionActividadExtraCreated($inscripcion)
                );

            }
            $conection->table('m_cliente')
                ->where('nummat', $cliente->nummat)
                ->update([
                    'mail_pers' => $validated['mail_pers'],
                    'cel' => $validated['cel']
                ]);

            $conection->commit();
            $conectionDefault->commit();
            return response()->json($inscripcion);
        } catch (\Throwable $th) {
            $conection->rollBack();
            $conectionDefault->rollBack();

            if (app()->isLocal())
                throw $th;

            report($th);
            return response()->json([
                'message' => $th->getMessage(),
            ], 500);

        }
    }

    /**
     * Display the specified resource.
     */
    public function show(InscripcionActividadExtra $inscripcionActividadExtra)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(InscripcionActividadExtra $inscripcionActividadExtra)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateInscripcionActividadExtraRequest $request, InscripcionActividadExtra $inscripcionActividadExtra)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(InscripcionActividadExtra $inscripcionActividadExtra)
    {
        Gate::authorize('delete', $inscripcionActividadExtra);

        $inscripcionActividadExtra->delete();

        return response()->json(null, 204);
    }
}
