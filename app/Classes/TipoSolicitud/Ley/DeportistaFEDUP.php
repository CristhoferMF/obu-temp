<?php

namespace App\Classes\TipoSolicitud\Ley;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Condiciones\PromSemestralAprobatorio;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use App\Classes\Core\TipoSolicitud;

class DeportistaFEDUP extends TipoSolicitud
{
    public string $codMotivo = "0316";
    public string $codBeca = "0100";
    public string $descripcion = "Estar reconocidos por el Instituto de Deporte de la USMP - Federación Peruana del Deporte.";

    public function __construct()
    {
    }

    public function templateRequisitos(): array
    {
        return [
            new AdjuntoTipoRequisito(
                nombre: 'Oficio o Resolución Rectoral',
                descripcion: 'Oficio emitido por Instituto de Deporte, indicando los alumnos que nos representan en FEDUP, o resolucion rectorial.',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF
            ),
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            PromSemestralAprobatorio::class,
            CeroCursosDesaprobados::class,
        ];
    }
}
