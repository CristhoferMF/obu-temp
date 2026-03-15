<?php

namespace App\Classes\TipoSolicitud\ApoyoSocioEconomico\B50;

use App\Classes\TipoSolicitud\ApoyoSocioEconomico\B100\PrssaTuna as PrssaTuna100;

final class PrssaTuna extends PrssaTuna100
{
    public string $codBeca = '0050';

    public function __construct()
    {
        //
    }

}
