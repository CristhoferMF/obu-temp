import { ESTADO_REQUISITO } from '@/utils/constants';

export default function getEstadoRequisito(estado: number) {
    let label = '';
    let color = '';
    let disabled = false;
    switch (estado) {
        case ESTADO_REQUISITO.PENDIENTE:
            label = 'Por validar';
            color = 'text-warning';
            break;
        case ESTADO_REQUISITO.APROBADO:
            label = 'Aprobado';
            color = 'text-success';
            break;
        case ESTADO_REQUISITO.OBSERVADO:
            label = 'Observado';
            color = 'text-custom-lightblue-accent';
            break;
        case ESTADO_REQUISITO.RECHAZADO:
            label = 'Rechazado';
            color = 'text-red-500';
            break;
        case ESTADO_REQUISITO.ESPERA:
            label = 'En espera';
            color = 'text-gray-700';
            disabled = true;
            break;
    }

    return { label, color, disabled };
}
