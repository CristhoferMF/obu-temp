<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class SacoOliveros extends TipoSolicitud
{
    public string $codMotivo = '0213';
    public string $codBeca = '0010';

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
                nombre: "Documento que acredita ser egresado del Colegio Saco Oliveros",
                descripcion: "certificado de estudios o constancia de logro",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            CeroCursosDesaprobados::class,
        ];
    }
}
