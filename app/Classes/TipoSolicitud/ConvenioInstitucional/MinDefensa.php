<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class MinDefensa extends TipoSolicitud
{
    public string $codMotivo = '0208';
    public string $codBeca = '0010';
    public string $descripcion = "Personal Militar y Civil que labora en la SEDE PRINCIPAL del Ministerio de Defensa";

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
                nombre: "Acta de nacimiento o carnet familiar",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
            new AdjuntoTipoRequisito(
                nombre: "Boleta de pago del titular miembro del MINDEF",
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
