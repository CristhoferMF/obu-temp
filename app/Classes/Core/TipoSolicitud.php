<?php

namespace App\Classes\Core;

use App\Models\TBeneficioBeca;
use App\Models\TBeneficioMotivo;

abstract class TipoSolicitud
{
    protected bool $canRenovar = true;

    public TBeneficioMotivo $tBeneficioMotivo;
    public TBeneficioBeca $tBeneficioBeca;

    public string $codMotivo;
    public string $codBeca;
    public string $className;
    public string $descripcion = '';

    /**
     * Summary of __construct
     * @param string $codMotivo // cod_motivo de la tabla t_beneficio_motivo
     */
    public function __construct(
        string $codMotivo,
        string $codBeca
    ) {
        $this->codMotivo = $codMotivo;
        $this->codBeca = $codBeca;
    }

    public function canRenovar(): bool
    {
        return $this->canRenovar;
    }

    private function loadTBeneficioMotivo(): void
    {
        $tBeneficioMotivo = TBeneficioMotivo::where('cod_motivo', $this->codMotivo)->first();
        if (empty($tBeneficioMotivo)) {
            throw new \Exception('Tipo de solicitud con cod_motivo ' . $this->codMotivo . ' no encontrado');
        }
        $this->tBeneficioMotivo = $tBeneficioMotivo;
    }

    private function loadTBeneficioBeca(): void
    {
        $this->tBeneficioBeca = TBeneficioBeca::where('cod_beca', $this->codBeca)->first();
    }

    public function tBeneficioMotivo(): TBeneficioMotivo
    {
        if (isset($this->tBeneficioMotivo)) {
            return $this->tBeneficioMotivo;
        }
        $this->loadTBeneficioMotivo();

        return $this->tBeneficioMotivo;
    }

    public function tBeneficioBeca(): TBeneficioBeca
    {
        if (isset($this->tBeneficioBeca)) {
            return $this->tBeneficioBeca;
        }
        $this->loadTBeneficioBeca();

        return $this->tBeneficioBeca;
    }

    public function codMotivo(): string
    {
        return $this->codMotivo;
    }

    public function codBeca(): string
    {
        return $this->codBeca;
    }

    public function descripcion(): string
    {
        return $this->descripcion;
    }

    public function className(): string
    {
        if (empty($this->className)) {
            $this->className = get_class($this);
        }
        return $this->className;
    }

    /**
     * @return string[]
     * App\Classes\Condiciones\Condicion::class[]
     */
    public function condicionesRenovacion(): array
    {
        return [];
    }

    /**
     * Summary of ensureCumpleCondicionesRenovacion
     * @param string $nummat
     * @param string $codper -- Periodo actual
     * @throws CondicionNoCumplidaException
     * @return void
     */
    public function ensureCumpleCondicionesRenovacion(string $nummat, string $codper): void
    {
        $condiciones = $this->condicionesRenovacion();

        if (empty($condiciones))
            return;

        foreach ($condiciones as $condicionClassName) {
            /** @var \App\Classes\Condiciones\Condicion $condicion */
            $condicion = new $condicionClassName($nummat, $codper);
            if (false === $condicion->cumple()) {
                throw new CondicionNoCumplidaException($condicion->errorMessage());
            }
        }
    }

    /**
     * @return \App\Classes\Core\TipoRequisito[]
     */
    abstract public function templateRequisitos(): array;

    public function toArray(bool $includeTBeneficioMotivo = false): array
    {
        return array_merge(
            [
                'codMotivo' => $this->codMotivo(),
                'codBeca' => $this->codBeca(),
                'className' => $this->className(),
                'descripcion' => $this->descripcion(),
                'requisitos' => array_map(
                    fn($requisito) => $requisito->toArray(),
                    $this->templateRequisitos()
                ),
                'condiciones' => array_map(fn($condicion) => [
                    'errorMessage' => $condicion::errorMessage(),
                    'successMessage' => $condicion::successMessage(),
                    'className' => $condicion::className(),
                    'message' => $condicion::message(),
                ], $this->condicionesRenovacion()),
            ],
            $includeTBeneficioMotivo ? [
                'tBeneficioMotivo' => $this->tBeneficioMotivo()->toArray(),
            ] : []
        );
    }

}

final class CondicionNoCumplidaException extends \Exception
{
    public function __construct(string $message)
    {
        parent::__construct($message);
    }
}
