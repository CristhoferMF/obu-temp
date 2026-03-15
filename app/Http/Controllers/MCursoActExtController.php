<?php

namespace App\Http\Controllers;

use App\Models\MCursoActExt;
use Illuminate\Http\Request;

class MCursoActExtController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'codper' => 'required|string',
        ]);

        if ($request->wantsJson()) {
            return response()->json(
                MCursoActExt::where('codper', $request->codper)
                    ->where('estado', true)
                    ->get()
            );
        }
    }
}
