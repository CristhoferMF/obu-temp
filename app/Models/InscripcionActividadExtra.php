<?php

namespace App\Models;

use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;

class InscripcionActividadExtra extends Model
{
    protected $fillable = [
        'm_curso_act_ext_id',
        'alumno',
        'nummat',
        'codper',
    ];

    protected function mCliente(): Attribute
    {
        return Attribute::make(
            get: fn() => MCliente::numMat($this->nummat)->first(),
        );
    }
}
