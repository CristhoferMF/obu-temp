<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TPeriodo extends Model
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
    protected $table = 't_periodo';

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */
    protected $fillable = [
        'codper',
        'desc_per',
        'abrev_codper',
        'nivel',
        'estado',
        'fec_ini',
        'fec_fin',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'fec_ini' => 'date',
        'fec_fin' => 'date',
        'estado' => 'boolean',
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
