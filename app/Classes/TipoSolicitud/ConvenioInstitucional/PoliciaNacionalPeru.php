<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Condiciones\PromSemestralAprobatorio;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class PoliciaNacionalPeru extends TipoSolicitud
{
    public string $codMotivo = '0206';
    public string $codBeca = '0040';
    public string $descripcion = "Personal PNP y civiles (actividad, disponibilidad o retiro); y cónyuge e hijos.";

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
                nombre: "Boleta de pago de padre o madre (miembro de la PNP)",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
            new AdjuntoTipoRequisito(
                nombre: "Acta de nacimiento o carnet de identidad familiar",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            CeroCursosDesaprobados::class,
            PromSemestralAprobatorio::class
        ];
    }
}
