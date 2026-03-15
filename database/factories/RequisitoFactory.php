<?php

namespace Database\Factories;

use App\Classes\TipoRequisito\AdjuntoTipoRequisito;
use App\Models\Requisito;
use App\Models\Solicitud;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Requisito>
 */
class RequisitoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {

        return [
            'solicitud_id' => Solicitud::factory(),
            'className' => AdjuntoTipoRequisito::class,
            'nombre' => $this->faker->name(),
            'descripcion' => $this->faker->sentence(),
            'rules' => AdjuntoTipoRequisito::DEFAULT_RULES_PDF,
            'value' => null,
            'estado' => fake()->randomElement([
                Requisito::ESTADO_ESPERA,
                Requisito::ESTADO_POR_VALIDAR
            ])
        ];
    }
}
