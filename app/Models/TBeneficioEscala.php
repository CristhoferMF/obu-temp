<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TBeneficioEscala extends Model
{
    protected $connection = 'master_database';
    protected $table = 't_beneficio_escala';

    protected $fillable = [
        'cod_escala',
        'desc_escala',
    ];

    protected $keyType = 'string';

    protected $primaryKey = 'cod_escala';
}
