<?php

namespace App\Classes\TipoSolicitud\SeguroConocimiento;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

/**
 * Summary of SeguroConocimiento
 * Beneficio del 10% para alumno de POSGRADO
 */
class SeguroConocimiento extends TipoSolicitud
{
    public string $codBeca = '0010';
    public string $codMotivo = '0701';

    public string $descripcion = 'Art. 16 Seguro del Conocimiento (Egresados)';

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
                nombre: 'Documento que acredite ser EGRESADO de USMP',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            CeroCursosDesaprobados::class
        ];
    }
}
