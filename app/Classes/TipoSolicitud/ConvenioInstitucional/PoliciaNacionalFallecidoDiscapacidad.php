<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Condiciones\PromSemestralAprobatorio;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class PoliciaNacionalFallecidoDiscapacidad extends TipoSolicitud
{
    public string $codMotivo = '0206';
    public string $codBeca = '0100';
    public string $descripcion = "Para hijo del personal PNP fallecido o se encuentra en discapacidad por Acto de Servicio y/o consecuencia del servicio.";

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
                nombre: "Resolución emitida por su institución, indicando fallecimiento en acto de servicio.",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            CeroCursosDesaprobados::class,
            PromSemestralAprobatorio::class,
        ];
    }
}
