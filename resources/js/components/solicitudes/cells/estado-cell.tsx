import { Badge } from '@/components/ui/badge';
import { Pill, PillStatus } from '@/components/ui/pill';
import { ESTADO_SOLICITUD } from '@/utils/constants';
import { CheckCircleIcon, Clock10Icon, FileIcon, XCircleIcon } from 'lucide-react';

type EstadoCellProps = {
    estado: number;
};
export default function EstadoCell({ estado }: EstadoCellProps) {
    switch (estado) {
        case ESTADO_SOLICITUD.PENDIENTE:
            return (
                <Pill>
                    <PillStatus>
                        <FileIcon className="text-amber-500" size={15} />
                        En trámite
                    </PillStatus>
                </Pill>
            );
        case ESTADO_SOLICITUD.APROBADO:
            return (
                <Pill>
                    <PillStatus>
                        <CheckCircleIcon className="text-green-500" size={15} />
                        Aprobado
                    </PillStatus>
                </Pill>
            );
        case ESTADO_SOLICITUD.OBSERVADO:
            return (
                <Pill>
                    <PillStatus>
                        <Clock10Icon className="text-custom-lightblue-accent" size={15} />
                        Observado
                    </PillStatus>
                </Pill>
            );
        case ESTADO_SOLICITUD.RECHAZADO:
            return (
                <Pill>
                    <PillStatus>
                        <XCircleIcon className="text-red-500" size={15} />
                        Rechazado
                    </PillStatus>
                </Pill>
            );
        case ESTADO_SOLICITUD.ESPERA:
            return (
                <Pill>
                    <PillStatus>
                        <Clock10Icon className="text-gray-600" size={15} />
                        En espera
                    </PillStatus>
                </Pill>
            );
        default:
            return <Badge variant="outline">Desconocido</Badge>;
    }
}
