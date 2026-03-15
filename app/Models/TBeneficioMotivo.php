<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TBeneficioMotivo extends Model
{
    protected $connection = 'master_database';
    protected $table = 't_beneficio_motivo';
    protected $keyType = 'string';
    protected $primaryKey = 'cod_motivo';

    protected $fillable = [
        'cod_motivo',
        'cod_tipmot',
        'tipo_motivo',
        'cod_descmot',
        'desc_motivo',
    ];


}
