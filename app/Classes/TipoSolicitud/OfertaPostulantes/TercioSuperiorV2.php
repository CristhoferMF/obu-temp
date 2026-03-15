<?php

namespace App\Classes\TipoSolicitud\OfertaPostulantes;

use App\Classes\Condiciones\PerteneceTercioSuperior;
use App\Classes\Core\TipoSolicitud;
use App\Classes\TipoRequisito\AdjuntoTipoRequisito;

class TercioSuperiorV2 extends TipoSolicitud
{
    public string $codMotivo = '0416';
    public string $codBeca = '0025';

    public function __construct()
    {
    }

    public function templateRequisitos(): array
    {
        return [
            new AdjuntoTipoRequisito(
                nombre: AdjuntoTipoRequisito::NOMBRE_SOLICITUD,
                rules: AdjuntoTipoRequisito::RULES_SOLICITUD
            ),
            new AdjuntoTipoRequisito(
                nombre: 'Constancia de pertenecer a Grupo Superior (TERCIO)',
                rules: AdjuntoTipoRequisito::RULES_SOLICITUD,
                descripcion: 'La constancia de Tercio Superior, deberá ser emitida por la Oficina de Registros Académicos, correspondiente al último semestre estudiado. En caso solicite constancia de décimo o quinto superior también es válido.'
            ),
        ];
    }
}
