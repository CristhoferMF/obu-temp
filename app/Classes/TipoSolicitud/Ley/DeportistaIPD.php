<?php

namespace App\Classes\TipoSolicitud\Ley;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Condiciones\PromSemestralAprobatorio;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use App\Classes\Core\TipoSolicitud;


class DeportistaIPD extends TipoSolicitud
{
    public string $codMotivo = "0317";
    public string $codBeca = "0100";
    public string $descripcion = "Estar reconocidos por el Instituto Nacional del Deporte y/o Federación Peruana del Deporte.";

    public function __construct()
    {
    }

    public function templateRequisitos(): array
    {
        return [
            new AdjuntoTipoRequisito(
                nombre: AdjuntoTipoRequisito::NOMBRE_SOLICITUD,
                rules: AdjuntoTipoRequisito::RULES_SOLICITUD
            ),
            new AdjuntoTipoRequisito(
                nombre: 'Constancia del IPD vigente',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            PromSemestralAprobatorio::class,
            CeroCursosDesaprobados::class,
        ];
    }
}
