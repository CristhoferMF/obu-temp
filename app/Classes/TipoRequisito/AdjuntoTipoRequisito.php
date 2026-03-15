<?php

namespace App\Classes\TipoRequisito;

use App\Classes\Core\TipoRequisito;

class AdjuntoTipoRequisito extends TipoRequisito
{
    const NOMBRE_SOLICITUD = 'Solicitud';
    const RULES_SOLICITUD = 'required|file|mimes:pdf|max:2048';
    const DEFAULT_RULES_PDF = 'required|file|mimes:pdf|max:2048';
    const DEFAULT_RULES_DOC = 'required|file|mimes:doc,docx|max:2048';

    public function __construct(
        string $nombre,
        ?string $descripcion = null,
        public ?string $rules = null,
    ) {
        parent::__construct($nombre, $descripcion);
    }

    public function rules(): string
    {
        return $this->rules;
    }

    public function toArray(): array
    {
        return [
            ...parent::toArray(),
            'rules' => $this->rules(),
        ];
    }

}
