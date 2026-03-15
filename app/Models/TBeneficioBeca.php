<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TBeneficioBeca extends Model
{
    const COD_BECA_0000 = '0000';
    /**
     * The connection name for the model.
     */
    protected $connection = 'master_database';

    /**
     * The table associated with the model.
     */
    protected $table = 't_beneficio_beca';

    /**
     * The primary key for the model.
     */
    protected $primaryKey = 'cod_beca';

    protected $keyType = 'string';

    /**
     * The attributes that are mass assignable.
     */
    protected $fillable = [
        'cod_beca',
        'desc_beca',
    ];
}
