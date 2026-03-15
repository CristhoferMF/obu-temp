<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class LiceoNaval extends TipoSolicitud
{
    public string $codMotivo = '0218';
    public string $codBeca = '0010';
    public string $descripcion = "Asociación de ex alumnos (se solicitado a UCAT) el convenio, a la fecha no ha sido enviado";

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
                nombre: "Constancia que acredite su pertenencia a la asociación.",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
            new AdjuntoTipoRequisito(
                nombre: "DNI del beneficiario",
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
