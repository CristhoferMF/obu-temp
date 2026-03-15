<?php

namespace App\Jobs;

use App\Classes\Condiciones\PerteneceTercioSuperior;
use App\Classes\Condiciones\PromSemestralMayor14;
use App\Classes\Core\CondicionNoCumplidaException;
use App\Classes\TipoSolicitud\OfertaPostulantes\TercioSuperiorV1;
use App\Classes\TipoSolicitud\OfertaPostulantes\TercioSuperiorV2;
use App\Classes\TipoSolicitudesManager;
use App\Models\Candidato;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class FilterCandidato implements ShouldQueue
{
    use Queueable;

    protected TipoSolicitudesManager $tipoSolicitudesManager;

    /**
     * Create a new job instance.
     */
    public function __construct(
        public string $codper_actual,
        public string $nummat,
        public string $cod_motivo,
        public string $cod_beca,
        public string $codper_anterior,
        public string $cod_esc,
        public string $nombre_alumno,
        public string $codalu,
    ) {
        $this->tipoSolicitudesManager = app(TipoSolicitudesManager::class);
    }

    public function isSuccess(): bool
    {
        $tipoSolicitud = $this->tipoSolicitudesManager->findByCodMotivo($this->cod_motivo, $this->cod_beca);

        if (in_array($tipoSolicitud->className(), [TercioSuperiorV1::class, TercioSuperiorV2::class])) {
            $codPerIngreso = DB::connection('master_database')->table('m_cliente_ingreso')->where('nummat', $this->nummat)->firstOrFail()?->codper;
            if (str($codPerIngreso)->substr(0, 4)->toInteger() >= 2024) {
                return (new PerteneceTercioSuperior($this->nummat, $this->codper_anterior))->cumple();
            }
            return (new PromSemestralMayor14($this->nummat, $this->codper_anterior))->cumple();
        }

        return cache()->remember(
            implode(',', ['ensureCumpleCondicionesRenovacion', $this->nummat, $this->codper_anterior]),
            now()->addMinutes(30),
            function () use ($tipoSolicitud) {
                try {
                    $tipoSolicitud->ensureCumpleCondicionesRenovacion($this->nummat, $this->codper_anterior);
                    return true;
                } catch (CondicionNoCumplidaException $e) {
                    return false;
                }
            }
        );
    }
    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $isSuccess = $this->isSuccess();

        if ($isSuccess) {
            Candidato::updateOrCreate(
                [
                    'nummat' => $this->nummat,
                    'codper' => $this->codper_actual,
                ],
                [
                    'codalu' => $this->codalu,
                    'alumno' => $this->nombre_alumno,
                    'cod_esc' => $this->cod_esc,
                    'cod_beca' => $this->cod_beca,
                    'cod_motivo' => $this->cod_motivo,
                ]
            );
        }
    }
}
