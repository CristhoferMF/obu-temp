<?php

namespace App\Classes\TipoSolicitud\ApoyoSocioEconomico\B25;

use App\Classes\TipoSolicitud\ApoyoSocioEconomico\B100\SituacionEconomica as SituacionEconomica100;

final class SituacionEconomica extends SituacionEconomica100
{
    public string $codBeca = "0025";

    public function __construct()
    {
    }
}
