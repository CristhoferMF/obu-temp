<?php

namespace App\Classes\TipoSolicitud\ApoyoSocioEconomico\B100;

use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class PrssaTuna extends TipoSolicitud
{
    public string $codMotivo = "0103";
    public string $codBeca = "0100";
    public string $descripcion = "Alumnos que participan en ambos programas y son autorizados vía Decanato.";

    public function __construct()
    {
        // empty
    }

    public function templateRequisitos(): array
    {
        return [
            new AdjuntoTipoRequisito(
                nombre: AdjuntoTipoRequisito::NOMBRE_SOLICITUD,
                rules: AdjuntoTipoRequisito::RULES_SOLICITUD
            ),
            new AdjuntoTipoRequisito(
                nombre: "Oficio de areas de RR.PP.",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
                descripcion: "Para el caso de PRSSA."
            ),
        ];
    }
}
