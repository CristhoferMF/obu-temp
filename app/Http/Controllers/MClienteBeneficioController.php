<?php

namespace App\Http\Controllers;

use App\Models\TPeriodo;
use Inertia\Inertia;

class MClienteBeneficioController extends Controller
{
    public function index()
    {
        return Inertia::render('mcliente_beneficio/index');
    }
}
