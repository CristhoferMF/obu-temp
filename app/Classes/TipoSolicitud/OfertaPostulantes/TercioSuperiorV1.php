<?php

namespace App\Classes\TipoSolicitud\OfertaPostulantes;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Condiciones\PromSemestralMayor14;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class TercioSuperiorV1 extends TipoSolicitud
{
    public string $codMotivo = '0415';
    public string $codBeca = '0025';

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
                nombre: 'Record de Notas',
                rules: AdjuntoTipoRequisito::RULES_SOLICITUD
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            PromSemestralMayor14::class,
            CeroCursosDesaprobados::class,
        ];
    }
}
