<?php

namespace App\Classes\TipoSolicitud\ApoyoSocioEconomico\B50;

use App\Classes\TipoSolicitud\ApoyoSocioEconomico\B100\SituacionEconomica as SituacionEconomica100;

final class SituacionEconomica extends SituacionEconomica100
{
    public string $codBeca = "0050";

    public function __construct()
    {
        //
    }
}
