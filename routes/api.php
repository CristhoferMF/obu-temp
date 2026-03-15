<?php

use App\Http\Controllers\Api\CandidatoController;
use App\Http\Controllers\Api\MClienteBeneficioController;
use App\Http\Controllers\Api\MClienteController;
use App\Http\Controllers\Api\SolicitudController;
use App\Http\Controllers\Api\RequisitoController;
use App\Http\Controllers\SolicitudChartController;
use App\Models\Candidato;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

Route::middleware('auth:jwt-fcctpauth')
    ->group(function () {
        Route::get('fcctpauth/user/candidato', function (Request $request) {

            \Illuminate\Support\Facades\Gate::authorize('viewOwn', Candidato::class);

            $candidato = Candidato::query()->where(
                [
                    'codper' => request('codper'),
                    'nummat' => $request->user()->num_mat
                ]
            )->firstOrFail();

            return response()->json($candidato);
        });
    });


Route::middleware(['auth', 'verified'])
    ->group(function () {
        Route::get('mcliente-beneficio/datatable', [MClienteBeneficioController::class, 'datatable'])
            ->name('mcliente_beneficio.datatable');
        Route::post('mcliente-beneficio/export', [MClienteBeneficioController::class, 'export'])
            ->name('mcliente_beneficio.export');
        Route::put('mcliente-beneficio/{beneficio}', [MClienteBeneficioController::class, 'update'])
            ->name('mcliente_beneficio.update');

        Route::get('m-cliente/search', [MClienteController::class, 'search'])
            ->name('m_cliente.search');

        Route::get('solicitudes/datatable', [SolicitudController::class, 'datatable'])
            ->name('solicitudes.datatable');
        Route::post('solicitudes/renovar', [SolicitudController::class, 'storeRenovar'])
            ->name('solicitudes.store_renovar');
        Route::get('solicitudes/alumno/datatable', [SolicitudController::class, 'alumnoDatatable'])
            ->name('solicitudes.alumno.datatable');
        Route::put('solicitudes/{solicitud}/estado', [SolicitudController::class, 'updateEstado'])
            ->name('solicitudes.update_estado');
        Route::resource('solicitudes', SolicitudController::class)
            ->parameters([
                'solicitudes' => 'solicitud'
            ])
            ->only([
                'index',
                'show',
                'store',
                'update',
                'destroy'
            ]);

        Route::get('solicitudes/chart/cod_beca', [SolicitudChartController::class, 'codBeca'])
            ->name('solicitudes.chart.cod_beca');
        Route::get('solicitudes/chart/kpi', [SolicitudChartController::class, 'kpi'])
            ->name('solicitudes.chart.kpi');
        Route::get('solicitudes/chart/tendencia-mensual', [SolicitudChartController::class, 'tendenciaMensual'])
            ->name('solicitudes.chart.tendencia_mensual');

        Route::put('requisitos/{requisito}/estado', [RequisitoController::class, 'updateEstado'])
            ->name('requisitos.updateEstado');
        Route::post('requisitos', [RequisitoController::class, 'store'])
            ->name('requisitos.store');

        Route::get('candidatos/datatable', [CandidatoController::class, 'datatable'])
            ->name('candidatos.datatable');
        Route::post('candidatos/generate', [CandidatoController::class, 'generate'])
            ->name('candidatos.generate');
        Route::delete('candidatos/{candidato}', [CandidatoController::class, 'destroy'])
            ->name('candidatos.destroy');

        Route::post('candidatos/export', [CandidatoController::class, 'export'])
            ->name('candidatos.export');
        Route::post('candidatos', [CandidatoController::class, 'store'])
            ->name('candidatos.store');
    });
