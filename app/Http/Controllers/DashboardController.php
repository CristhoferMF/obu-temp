<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        if (auth()->user()->hasRole('admin')) {
            return inertia('dashboard/index');
        }
        return redirect()->route('solicitudes.alumno');
    }
}
