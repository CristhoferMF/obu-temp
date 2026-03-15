<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Candidato extends Model
{
    protected $table = 'candidatos';

    protected $fillable = [
        'nummat',
        'codalu',
        'alumno',
        'cod_esc',
        'cod_beca',
        'cod_motivo',
        'codper',
    ];
}
