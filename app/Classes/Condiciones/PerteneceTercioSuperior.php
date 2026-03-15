<?php
namespace App\Classes\Condiciones;

use App\Models\MClienteBeneficio;
use Illuminate\Support\Facades\DB;

class PerteneceTercioSuperior extends Condicion
{
    public function cumple(): bool
    {
        return DB::connection('master_database')
            ->table('m_cliente_merito')
            ->where('codper', $this->periodo)
            ->where('tercio', 'X')
            ->where('nummat', $this->nummat)
            ->exists();
    }

    public static function message(): string
    {
        return 'El estudiante debe cumplir con la condición de pertenecer al tercio superior.';
    }

    public static function successMessage(): string
    {
        return 'El estudiante cumple con la condición de pertenecer al tercio superior.';
    }

    public static function errorMessage(): string
    {
        return 'El estudiante no cumple con la condición de pertenecer al tercio superior.';
    }
}
