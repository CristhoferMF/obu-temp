<?php

namespace App\Models;

use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Requisito extends Model
{
    /** @use HasFactory<\Database\Factories\RequisitoFactory> */
    use HasFactory;

    const ESTADO_POR_VALIDAR = 0;
    const ESTADO_APROBADO = 1;
    const ESTADO_OBSERVADO = 2;
    const ESTADO_RECHAZADO = 3;
    public const ESTADO_ESPERA = 4; // espera subir archivo

    public static function estados(): array
    {
        return [
            self::ESTADO_POR_VALIDAR => 'Por validar',
            self::ESTADO_APROBADO => 'Aprobado',
            self::ESTADO_OBSERVADO => 'Observado',
            self::ESTADO_RECHAZADO => 'Rechazado',
        ];
    }

    protected $fillable = [
        'solicitud_id',
        'className',
        'nombre',
        'descripcion',
        'rules',
        'value',
        'file_path',
        'file_name',
        'estado'
    ];

    protected $casts = [
        'solicitud_id' => 'integer',
        'estado' => 'integer',
    ];


    public function solicitud()
    {
        return $this->belongsTo(Solicitud::class);
    }

    public function isEstadoObservado(): bool
    {
        return $this->estado === self::ESTADO_OBSERVADO;
    }

    public function isEstadoEspera(): bool
    {
        return $this->estado === self::ESTADO_ESPERA;
    }

    public function observaciones()
    {
        return $this->hasMany(Observacion::class);
    }

    public function isTipoAdjunto(): bool
    {
        return $this->className === AdjuntoTipoRequisito::class;
    }
}
