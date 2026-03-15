<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class Adex extends TipoSolicitud
{
    public string $codMotivo = '0215';
    public string $codBeca = '0010';
    public string $descripcion = "Personal del ADEX (titular ) como egresado , titulado o personal administrativo que labora en ADEX ,conyuge o hijo.";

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
                nombre: "Boleta de haberes (ultimo mes ) del titular",
                rules: AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            ),
            new AdjuntoTipoRequisito(
                nombre: "Acta de matrimonio o nacimiento segun sea el caso",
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
