<?php

namespace App\Classes\TipoSolicitud\PactoColectivo;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Condiciones\PromSemestralAprobatorio;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use App\Classes\Core\TipoSolicitud;

class ConvenioSueas extends TipoSolicitud
{
    public string $codBeca = "0100";
    public string $codMotivo = "0521";
    public string $descripcion = "Hijos del personal administrativo estable.";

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
                nombre: "Acta de nacimiento de alumno",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF
            ),
            new AdjuntoTipoRequisito(
                nombre: 'Última boleta de pago o constancia de trabajo',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
                descripcion: 'Última boleta de pago del padre/madre por quien se obtuvo el derecho, o la constancia de trabajo actualizada emitida por la Oficina de Recursos Humanos de la USMP.'
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            CeroCursosDesaprobados::class,
            PromSemestralAprobatorio::class,
        ];
    }
}
