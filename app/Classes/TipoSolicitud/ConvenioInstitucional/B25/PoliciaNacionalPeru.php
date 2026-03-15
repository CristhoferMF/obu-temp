<?php

namespace App\Classes\TipoSolicitud\ConvenioInstitucional\B25;

use App\Classes\Condiciones\CeroCursosDesaprobados;
use App\Classes\TipoSolicitud\ConvenioInstitucional\PoliciaNacionalPeru as PoliciaNacionalPeruBase;

/**
 * Summary of PoliciaNacionalPeru
 * Beneficio del 25% para alumno de POSGRADO
 */
class PoliciaNacionalPeru extends PoliciaNacionalPeruBase
{
    public string $codBeca = '0025';

    public function __construct()
    {
    }

    public function condicionesRenovacion(): array
    {
        return [
            CeroCursosDesaprobados::class,
        ];
    }

}
