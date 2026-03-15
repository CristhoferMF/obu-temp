<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FichaIngresantePariente extends Model
{
    protected $fillable = [
        'ficha_ingresante_id',
        'ap',
        'am',
        'nombres',
        'fec_nac',
        'tipo_parentesco',
        'cod_est_civ',
        'ocupacion',
        'centro_ocupacion',
        'dir_ocupacion',
        'celular',
        'is_paga_pension',
    ];

    protected $casts = [
        'fec_nac' => 'date',
        'is_paga_pension' => 'boolean',
    ];

    public function fichaIngresante(): BelongsTo
    {
        return $this->belongsTo(FichaIngresante::class);
    }
}
