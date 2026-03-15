<?php

namespace App\Models;

use App\Classes\Core\TipoSolicitud;
use FcctpUsmp\MasterDatabase\Models\MCliente;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Solicitud extends Model
{
    /** @use HasFactory<\Database\Factories\SolicitudFactory> */
    use HasFactory, SoftDeletes;

    const ESTADO_EN_TRAMITE = 0;
    const ESTADO_APROBADO = 1;
    const ESTADO_OBSERVADO = 2;
    const ESTADO_RECHAZADO = 3;
    const ESTADO_ESPERA = 4;

    const TAG_RENOVACION = 'renovación';
    const TAG_NUEVO = 'nuevo';

    protected $table = 'solicitudes';

    protected $fillable = [
        'nummat',
        'iniciado_at',
        'finalizado_at',
        'comentarios_solicitud',
        'cod_beca',
        'cod_motivo',
        'tipo_solicitud', // \App\Models\TipoSolicitud
        'tags',
        'estado', // 0 = pendiente, 1 = aprobado, 2 = observado, 3 = rechazado ,4 = cancelado,
        'codper',
        'nivel',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected $casts = [
        'iniciado_at' => 'datetime',
        'finalizado_at' => 'datetime',
        'estado' => 'integer',
        'tags' => 'array',
    ];

    protected $appends = [
        'tipo_solicitud_array',
    ];

    public static function createFromTipoSolicitud(string $nummat, string $nivel, string $codper, TipoSolicitud $tipoSolicitud, array $data = [])
    {
        return Solicitud::create([
            'cod_motivo' => $tipoSolicitud->codMotivo(),
            'cod_beca' => $tipoSolicitud->codBeca(),
            'tipo_solicitud' => $tipoSolicitud->className(),
            'estado' => Solicitud::ESTADO_EN_TRAMITE,
            'iniciado_at' => now(),
            'codper' => $codper,
            'nivel' => $nivel,
            'nummat' => $nummat,
            ...$data,
        ]);
    }

    protected function periodo(): Attribute
    {
        return Attribute::make(
            get: fn($value, $attributes) => TPeriodo::query()->where('codper', $attributes['codper'])->firstOrNew(),
        );
    }

    protected function tipoSolicitudArray(): Attribute
    {
        return Attribute::make(
            get: function ($value, $attributes) {
                if (empty($attributes['tipo_solicitud'])) {
                    return null;
                }
                $asbtract = $attributes['tipo_solicitud'];
                /**
                 * @var \App\Classes\Core\TipoSolicitud $instance
                 */
                $instance = app($asbtract);
                if (empty($instance)) {
                    throw new \InvalidArgumentException(sprintf('No se encontro la instancia de %s', $asbtract));
                }
                return $instance->toArray();
            },
        );
    }
    protected function tipoSolicitudInstance(): Attribute
    {
        return Attribute::make(
            get: function ($value, $attributes) {
                if (empty($attributes['tipo_solicitud'])) {
                    return null;
                }
                $asbtract = $attributes['tipo_solicitud'];
                /**
                 * @var \App\Classes\Core\TipoSolicitud $instance
                 */
                $instance = app($asbtract);
                if (empty($instance)) {
                    throw new \InvalidArgumentException(sprintf('No se encontro la instancia de %s', $asbtract));
                }
                return $instance;
            },
        );
    }

    protected function mCliente(): Attribute
    {
        return Attribute::make(
            get: fn($value, $attributes) => MCliente::query()->where('nummat', $attributes['nummat'])->first(),
        );
    }

    protected function tBeneficioBeca(): Attribute
    {
        return Attribute::make(
            get: fn($value, $attributes) => TBeneficioBeca::query()->where('cod_beca', $attributes['cod_beca'])->first(),
        );
    }

    protected function tBeneficioMotivo(): Attribute
    {
        return Attribute::make(
            get: fn($value, $attributes) => TBeneficioMotivo::query()->where('cod_motivo', $attributes['cod_motivo'])->first(),
        );
    }

    public function isEstadoObservado(): bool
    {
        return $this->estado === self::ESTADO_OBSERVADO;
    }

    public function isEstadoEspera(): bool
    {
        return $this->estado === self::ESTADO_ESPERA;
    }

    public function requisitos()
    {
        return $this->hasMany(Requisito::class);
    }

    public function observaciones()
    {
        return $this->hasMany(Observacion::class);
    }

    public static function firstByNummatAndCodper($nummat, $codper)
    {
        return self::where('nummat', $nummat)->where('codper', $codper)->first();
    }
}
