<?php
namespace App\Classes\Condiciones;

use App\Models\MClienteBeneficio;

class CursosAprobadoMayorMitadMatriculados extends Condicion
{
    public function cumple(): bool
    {
        $beneficio = MClienteBeneficio::where('nummat', $this->nummat)
            ->condMatriculados()
            ->latest('codper')
            ->first();

        return $beneficio?->nro_cur_apr >= $beneficio?->nro_cur_mat / 2;
    }

    public static function message(): string
    {
        return 'El estudiante debe cumplir con la condición de aprobar más del 50% de cursos matriculados.';
    }

    public static function successMessage(): string
    {
        return 'El estudiante cumple con la condición de aprobar más del 50% de cursos matriculados.';
    }

    public static function errorMessage(): string
    {
        return 'El estudiante no cumple con la condición de aprobar más del 50% de cursos matriculados.';
    }
}
