<?php

namespace App\Classes\Condiciones;

use App\Models\MClienteBeneficio;


class PromSemestralMayor14 extends Condicion
{
    public function cumple(): bool
    {
        $beneficio = MClienteBeneficio::where('nummat', $this->nummat)
            ->condMatriculados()
            ->latest('codper')
            ->first();

        return $beneficio?->prom_sem >= 14;
    }

    public static function message(): string
    {
        return 'El estudiante debe cumplir con la condición de tener promedio ponderado semestral mayor o igual a 14.';
    }

    public static function successMessage(): string
    {
        return 'El estudiante cumple con la condición de tener promedio ponderado semestral mayor o igual a 14.';
    }

    public static function errorMessage(): string
    {
        return 'El estudiante no cumple con la condición de tener promedio ponderado semestral mayor o igual a 14.';
    }
}
