<?php

namespace App\Classes\TipoSolicitud\Ley;

use App\Classes\Condiciones\CursosAprobadoMayorMitadMatriculados;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use App\Classes\Core\TipoSolicitud;

class Orfandad extends TipoSolicitud
{
    public string $codMotivo = "0318";
    public string $codBeca = "0100";
    public string $descripcion = "Fallecimiento del padre, madre o tutor encargado de solventar los gastos de educación, siempre que el deceso se haya producido en condición de alumno y demuestre insolvencia económica.";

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
                nombre: 'Certificado de defunción',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF
            ),
            new AdjuntoTipoRequisito(
                nombre: 'Acta de defunción',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF
            ),
            new AdjuntoTipoRequisito(
                nombre: 'Partida de nacimiento del alumno',
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF
            )
        ];
    }

    public function condicionesRenovacion(): array
    {
        return [
            CursosAprobadoMayorMitadMatriculados::class,
        ];
    }
}
