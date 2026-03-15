<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class FichaIngresanteAlumno extends Model
{
    protected $fillable = [
        'ficha_ingresante_id',
        'cod_est_civ',
        'sexo',
        'cel',
        'tel',
        'mail_pers',
        'ubigeo_dom',
        'dir_dom',
        'is_alt_ubigeo',
        'ubigeo_alt',
        'dir_alt',
        'cod_inst_proc',
        'inst_proc',
        'has_trabajo',
        'dir_trabajo',
        'if_aporta_pension',
        'cod_seg_med',
        'cod_sang',
        'if_discapacidad',
        'if_enfermedad',
        'if_hermanos',
        'hermanos_comentario',
        'comentarios',
    ];

    protected $casts = [
        'is_alt_ubigeo' => 'boolean',
        'has_trabajo' => 'boolean',
        'if_aporta_pension' => 'boolean',
        'if_discapacidad' => 'boolean',
        'if_enfermedad' => 'boolean',
        'if_hermanos' => 'boolean',
    ];

    public function fichaIngresante(): BelongsTo
    {
        return $this->belongsTo(FichaIngresante::class);
    }
}
