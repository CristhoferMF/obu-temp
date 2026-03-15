<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Periodo extends Model
{

    /**
     * The connection name for the model.
     *
     * @var string
     */
    protected $connection = 'master_database';

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'periodos';

    /**
     * The primary key for the model.
     *
     * @var string
     */
    protected $primaryKey = 'codperiodo';

    protected $keyType = 'string';

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'codperiodo',
        'periodo',
        'sap_codperiodo',
        'sis_codperiodo',
        'activa',
        'fec_ini',
        'fec_fin',
        'tolerancia',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'fec_ini' => 'date',
        'fec_fin' => 'date',
        'tolerancia' => 'integer',
        'activa' => 'boolean',
    ];

    /**
     * The attributes that should be mutated to dates.
     *
     * @var array
     */
    protected $dates = [
        'fec_ini',
        'fec_fin',
    ];
}
