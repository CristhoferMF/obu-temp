<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

final class EjercitoDelPeru extends TipoSolicitud
{
    public string $codMotivo = "0207";
    public string $codBeca = "0100";
    public string $descripcion = "01 BECA por carrrera para DEFENSORES DE LA PATRIA y 01 BECA por carrrera para HEROES CHAVÍN DE HUANTAR";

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
                nombre: "Documento enviado por la jefatura de Bienestar de la Ejército",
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
