<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Observacion extends Model
{
    const TIPO_DEFAULT = 'default';
    const TIPO_REQUISITO = 'requisito';
    const TIPO_REQUISITO_OBSERVADO = 'requisito_observado';
    const TIPO_SOLICITUD_RECHAZADA = 'solicitud_rechazada';
    const TIPO_SOLICITUD_APROBADA = 'solicitud_aprobada';

    protected $table = 'observaciones';

    protected $fillable = [
        'solicitud_id',
        'requisito_id',
        'tipo',
        'observacion',
        'completed_at',
    ];

    protected $casts = [
        'completed_at' => 'datetime',
    ];

    #[Scope]
    public function tipoRequisitoObservado(Builder $query)
    {
        return $query->where('tipo', self::TIPO_REQUISITO_OBSERVADO);
    }

    public function solicitud()
    {
        return $this->belongsTo(Solicitud::class);
    }

    public function requisito()
    {
        return $this->belongsTo(Requisito::class);
    }
}
