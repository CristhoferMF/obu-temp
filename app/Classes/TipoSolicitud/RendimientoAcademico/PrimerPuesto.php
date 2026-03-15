<?php

namespace App\Classes\TipoSolicitud\RendimientoAcademico;

use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;


class PrimerPuesto extends TipoSolicitud
{

    public string $codBeca = '0100';
    public string $codMotivo = '0627';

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
                nombre: 'Record de notas',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF
            ),
        ];
    }
}
