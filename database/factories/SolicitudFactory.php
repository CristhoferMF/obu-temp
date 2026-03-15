<?php

namespace Database\Factories;

use App\Classes\TipoSolicitud\Ley\DeportistaIPD;
use App\Models\Solicitud;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Arr;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Solicitud>
 */
class SolicitudFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $tipo = new DeportistaIPD();

        return [
            'nummat' => fake()->unique()->numberBetween(1, 1000),
            'iniciado_at' => fake()->dateTimeBetween('-1 week', 'now'),
            'finalizado_at' => fake()->optional()->dateTimeBetween('now', '+1 week'),
            'comentarios_solicitud' => fake()->text(),
            'cod_beca' => $tipo->codBeca(),
            'cod_motivo' => $tipo->codMotivo(),
            'tipo_solicitud' => $tipo::class,
            'tags' => [],
            'estado' => fake()->randomElement([Solicitud::ESTADO_EN_TRAMITE, Solicitud::ESTADO_APROBADO]),
            'codper' => fake()->text(5),
            'nivel' => fake()->randomElement(['PREGRADO', 'POSGRADO']),
        ];
    }
}
