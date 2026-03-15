<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MCursoActExt extends Model
{
    public $timestamps = false;
    protected $connection = 'master_database';
    protected $table = 'm_curso_act_ext';

    protected $casts = [
        'estado' => 'boolean'
    ];
}
