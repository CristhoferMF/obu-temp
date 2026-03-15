<?php

namespace App\Models;

use FcctpUsmp\MasterDatabase\Models\T\TSede;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class MClienteBeneficio extends Model
{
    public $timestamps = false;
    protected $connection = 'master_database';
    protected $table = 'm_cliente_beneficio';

    protected $fillable = [
        'cod_sede',
        'cod_esc',
        'nummat',
        'escala',
        'cod_beca',
        'cod_motivo',
        'nro_doc_beca',
        'fec_doc_beca',
        'prom_sem',
        'prom_gen',
        'nro_cred_mat',
        'nro_cur_mat',
        'nro_cur_apr',
        'nro_cur_des',
        'codper',
        'nivel',
        'cond_mat',
    ];

    #[Scope]
    protected function condMatriculados(Builder $query): void
    {
        $query->where('cond_mat', 'MT');
    }

    #[Scope]
    protected function condRetiroCiclo(Builder $query): void
    {
        $query->where('cond_mat', 'RC');
    }

    #[Scope]
    protected function condMatCanRenovar(Builder $query): void
    {
        $query->where(fn($query) =>
            $query->orWhere(fn($query) => $this->condRetiroCiclo($query))
                ->orWhere(fn($query) => $this->condMatriculados($query)));
    }

    #[Scope]
    protected function sedes(Builder $query): void
    {
        $query->whereIn('cod_sede', [
            TSede::COD_SEDE_COMAS,
            TSede::COD_SEDE_LIMA,
            TSede::COD_SEDE_STA_ANITA,
        ]);
    }
}
