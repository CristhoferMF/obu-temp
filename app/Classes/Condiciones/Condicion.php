<?php
namespace App\Classes\Condiciones;


abstract class Condicion
{
    protected string $nummat;
    protected string $periodo;


    public function __construct(
        string $nummat,
        string $periodo,
    ) {
        $this->nummat = $nummat;
        $this->periodo = $periodo;
    }

    abstract public function cumple(): bool;

    abstract public static function errorMessage(): string;
    abstract public static function successMessage(): string;

    abstract public static function message(): string;

    public static function className(): string
    {
        return static::class;
    }

}
