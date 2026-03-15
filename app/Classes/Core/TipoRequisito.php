<?php

namespace App\Classes\Core;

class TipoRequisito
{
    public string $className;
    public string $nombre;
    public ?string $descripcion = null;


    public function __construct(
        string $nombre,
        ?string $descripcion = null,
    ) {
        $this->nombre = $nombre;
        $this->descripcion = $descripcion;
    }

    public function className(): string
    {
        if (empty($this->className)) {
            $this->className = get_class($this);
        }
        return $this->className;
    }

    public function nombre(): string
    {
        return $this->nombre;
    }

    public function descripcion(): ?string
    {
        return $this->descripcion;
    }

    public function toArray(): array
    {
        return [
            'className' => $this->className(),
            'nombre' => $this->nombre(),
            'descripcion' => $this->descripcion(),
        ];
    }

}
