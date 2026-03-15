<?php

namespace App\Classes;

use App\Classes\Core\TipoSolicitud;

class TipoSolicitudesManager
{
    /**
     * @return \App\Classes\Core\TipoSolicitud|null
     */
    public function findByCodMotivo(string $codMotivo, string $codBeca, $throws = true)
    {
        foreach ($this->instances() as $instance) {

            if ($instance->codMotivo === $codMotivo && $instance->codBeca === $codBeca) {
                return $instance;
            }
        }

        if ($throws) {
            throw new \Exception("Tipo de solicitud no encontrado {$codMotivo},{$codBeca}");
        }

        return null;
    }

    public function instances($onlyRenovar = true): array
    {
        $dir = app_path('Classes/TipoSolicitud');
        $files = array_merge(glob($dir . '/**/*.php'), glob($dir . '/**/**/*.php'));

        return collect($files)
            ->map(fn($path) => str_replace($dir . '/', '', $path))
            ->map(fn($path) => str_replace('.php', '', str_replace('/', '\\', $path)))
            ->map(fn($class) => app($abstract = "App\\Classes\\TipoSolicitud\\{$class}"))
            ->filter(fn(TipoSolicitud $instance) => $onlyRenovar ? $instance->canRenovar() : true)
            ->toArray();
    }

}
