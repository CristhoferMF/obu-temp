import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import getEstadoRequisito from '@/services/getEstadoRequisito';
import isTipoAdjuntoRequisito from '@/services/isTipoAdjuntoRequisito';
import { SquareArrowOutUpRight } from 'lucide-react';
import { SolicitudProp } from '.';
import DatosSolicitante from '../../datos-solicitante';

type Props = {
    solicitud: SolicitudProp;
};
export function InformacionForAlumnoDialogContent({ solicitud: { requisitos, ...solicitud } }: Props) {
    return (
        <div className="space-y-4">
            <div>
                <DatosSolicitante solicitud={solicitud} mCliente={solicitud.m_cliente} />
            </div>
            <div>
                <h3 className="mb-4 text-lg font-semibold">Documentos</h3>
                <div className="space-y-2">
                    {requisitos
                        // show only adjuntos
                        .filter((requisito) => isTipoAdjuntoRequisito(requisito))
                        .map((requisito) => (
                            <div key={requisito.id}>
                                <div className="rounded-lg bg-muted p-4 text-sm">
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                        <div className="flex-1 pb-1">
                                            <div className="inline-block max-w-sm font-medium">{requisito.nombre}</div>
                                            <p className="text-xs text-gray-600">{requisito.descripcion}</p>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            {requisito.file_path && (
                                                <a href={route('requisitos.download', requisito.id)} target="_blank">
                                                    <Button variant="outline" type="button">
                                                        <SquareArrowOutUpRight className="size-4" />
                                                    </Button>
                                                </a>
                                            )}
                                            <Button className="min-w-[120px]" variant="ghost" type="button">
                                                <span className={cn('font-semibold', getEstadoRequisito(requisito.estado).color)}>
                                                    {getEstadoRequisito(requisito.estado).label}
                                                </span>
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}
