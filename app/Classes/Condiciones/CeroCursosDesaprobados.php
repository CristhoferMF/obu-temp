<?php
namespace App\Classes\Condiciones;

use App\Models\MClienteBeneficio;


class CeroCursosDesaprobados extends Condicion
{
    public function cumple(): bool
    {
        $beneficio = MClienteBeneficio::where('nummat', $this->nummat)
            ->condMatriculados()
            ->latest('codper')
            ->first();

        return $beneficio?->nro_cur_des === 0;
    }

    public static function message(): string
    {
        return 'El estudiante debe cumplir con la condición de tener cero cursos desaprobados.';
    }

    public static function successMessage(): string
    {
        return 'El estudiante cumple con la condición de tener cero cursos desaprobados.';
    }

    public static function errorMessage(): string
    {
        return 'El estudiante no cumple con la condición de tener cero cursos desaprobados.';
    }
}
