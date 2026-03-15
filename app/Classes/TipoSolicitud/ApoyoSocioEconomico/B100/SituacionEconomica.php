<?php

namespace App\Classes\TipoSolicitud\ApoyoSocioEconomico\B100;

use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class SituacionEconomica extends TipoSolicitud
{
    public string $codMotivo = "0104";
    public string $codBeca = "0100";

    public string $descripcion = "Por situaciones económicas o de salud debidamente verificadas.";

    public function __construct()
    {
        //
    }

    public function templateRequisitos(): array
    {
        return [
            new AdjuntoTipoRequisito(
                nombre: AdjuntoTipoRequisito::NOMBRE_SOLICITUD,
                rules: AdjuntoTipoRequisito::RULES_SOLICITUD
            ),
        ];
    }
}
