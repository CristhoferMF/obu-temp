<?php

use App\Http\Controllers\ActividadesExtracurricularesController;
use App\Http\Controllers\CandidatoController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FichaIngresanteController;
use App\Http\Controllers\InscripcionActividadExtraController;
use App\Http\Controllers\MClienteBeneficioController;
use App\Http\Controllers\MCursoActExtController;
use App\Http\Controllers\RequisitoController;
use App\Http\Controllers\SolicitudChartController;
use App\Http\Controllers\SolicitudController;
use App\Models\Candidato;
use Illuminate\Auth\Access\Gate;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', fn() => redirect()->route('dashboard'))->name('home');

Route::get('ficha-ingresantes/{fichaIngresante}/complete', [FichaIngresanteController::class, 'complete'])
    ->name('ficha-ingresantes.complete');
Route::post('ficha-ingresantes/{fichaIngresante}/complete', [FichaIngresanteController::class, 'completeAndSave'])
    ->name('ficha-ingresantes.complete_and_save');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
    Route::get('mcliente-beneficio', [MClienteBeneficioController::class, 'index'])->name('mcliente_beneficio.index');
    Route::get('solicitudes/renovar', [SolicitudController::class, 'renovar'])
        ->name('solicitudes.renovar');
    Route::get('solicitudes/datatable', [SolicitudController::class, 'datatable'])
        ->name('solicitudes.datatable');
    Route::get('solicitudes/alumno', [SolicitudController::class, 'alumno'])
        ->name('solicitudes.alumno');
    Route::resource('solicitudes', SolicitudController::class)
        ->parameters([
            'solicitudes' => 'solicitud'
        ])
        ->only('index', 'create', 'show', 'edit');

    Route::get('requisitos/download/{requisito}', [RequisitoController::class, 'download'])
        ->name('requisitos.download');

    Route::get('candidatos', [CandidatoController::class, 'index'])
        ->name('candidatos.index');
    Route::get('candidatos/create', [CandidatoController::class, 'create'])
        ->name('candidatos.create');
    Route::get('candidatos/import', [CandidatoController::class, 'import'])
        ->name('candidatos.import');
    Route::post('candidatos/import', [CandidatoController::class, 'storeImport'])
        ->name('candidatos.store_import');

    Route::prefix('actividades-extracurriculares')
        ->name('actividades-extracurriculares.')
        ->group(function () {
            Route::get('', [ActividadesExtracurricularesController::class, 'index'])
                ->name('index');
            Route::get('create', [ActividadesExtracurricularesController::class, 'create'])
                ->name('create');
        });

    Route::get('m-curso-act-ext', [MCursoActExtController::class, 'index'])
        ->name('m-curso-act-ext.index');
    Route::get('inscripcion-actividad-extra/admin', [InscripcionActividadExtraController::class, 'admin'])
        ->name('inscripcion-actividad-extra.admin');
    Route::resource('inscripcion-actividad-extra', InscripcionActividadExtraController::class)
        ->only('index', 'store', 'destroy');
    Route::post('inscripcion-actividad-extra/export', [InscripcionActividadExtraController::class, 'exportResults'])
        ->name('inscripcion-actividad-extra.export');

    Route::name('ficha-ingresantes.')
        ->prefix('ficha-ingresantes')
        ->group(function () {
            Route::post('bulk-store', [FichaIngresanteController::class, 'bulkStore'])
                ->name('bulk-store');
            Route::post('bulk-mail', [FichaIngresanteController::class, 'bulkMail'])
                ->name('bulk-mail');
            Route::post('charts', [FichaIngresanteController::class, 'charts'])
                ->name('charts');
            Route::post('{fichaIngresante}/mail', [FichaIngresanteController::class, 'mail'])
                ->name('mail');
            Route::get('cod-per/{codper}', [FichaIngresanteController::class, 'codper'])
                ->name('codper');
        });

    Route::resource('ficha-ingresantes', FichaIngresanteController::class)
        ->only('index', 'show', 'store', 'destroy');
});

// require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';

Route::prefix('api')
    ->name('api.')
    ->group(__DIR__ . '/api.php');
