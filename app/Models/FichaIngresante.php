<?php

namespace App\Models;

use FcctpUsmp\MasterDatabase\Models\MCliente;
use FcctpUsmp\MasterDatabase\Models\MClienteSemestre;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class FichaIngresante extends Model
{
    use HasUuids;

    protected $fillable = [
        'nummat',
        'notified_at',
        'completed_at',
        'codper',
    ];

    protected $casts = [
        'notified_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    protected function mCliente(): Attribute
    {
        return Attribute::make(
            get: fn() => MCliente::numMat($this->nummat)->first(),
        );
    }

    protected function mClienteSemestre(): Attribute
    {
        return Attribute::make(
            get: fn() => MClienteSemestre::numMat($this->nummat)->latest('codper')->first(),
        );
    }

    public function fichaIngresanteAlumno()
    {
        return $this->hasOne(FichaIngresanteAlumno::class);
    }

    public function fichaIngresanteParientes()
    {
        return $this->hasMany(FichaIngresantePariente::class);
    }
}
