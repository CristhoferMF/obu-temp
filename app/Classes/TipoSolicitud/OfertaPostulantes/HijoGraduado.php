<?php

namespace App\Classes\TipoSolicitud\OfertaPostulantes;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class HijoGraduado extends TipoSolicitud
{
    public string $codMotivo = '0419';
    public string $codBeca = '0010';
    public string $descripcion = "Hijos de graduados de los programas de pre grado (Bachilleres y Titulados).";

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
                nombre: "Presentación de constancia de egresado USMP, título profesional o bachiller, del padre o madre.",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
            new AdjuntoTipoRequisito(
                nombre: "Acta de nacimiento",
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
