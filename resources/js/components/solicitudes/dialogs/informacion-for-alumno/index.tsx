import { Button } from '@/components/ui/button';
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogScroll, DialogTitle } from '@/components/ui/dialog';
import { Spinner } from '@/components/ui/spinner';
import { MCliente, Requisito, Solicitud, TBeneficioBeca, TBeneficioMotivo, TipoSolicitudArray } from '@/types';
import { CUSTOM_EVENTS } from '@/utils/constants';
import axios from 'axios';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { InformacionForAlumnoDialogContent } from './content';

export type SolicitudProp = Solicitud<{
    m_cliente: MCliente;
    requisitos: Requisito[];
    t_beneficio_beca: TBeneficioBeca;
    t_beneficio_motivo: TBeneficioMotivo;
    tipo_solicitud_array: TipoSolicitudArray;
}>;
export default function InformacionForAlumnoDialog() {
    const [open, setOpen] = useState(false);
    const [id, setId] = useState<number>();
    const [solicitud, setSolicitud] = useState<SolicitudProp>();

    const onOpenChange = (open: boolean) => {
        if (!open) {
            setTimeout(() => {
                setId(undefined);
            }, 300);
        }
        setOpen(open);
    };

    useEffect(() => {
        async function fetchData() {
            if (!id) {
                setSolicitud(undefined);
                return;
            }

            toast.loading('Cargando solicitud');
            const solicitud = await axios.get<Solicitud>(route('api.solicitudes.show', id));
            setSolicitud(solicitud.data);
            toast.dismiss();
        }
        fetchData();
    }, [id]);

    useEffect(() => {
        const handlerCustomEventSetId = (event: CustomEvent<number>) => {
            setId(event.detail);
            setOpen(true);
        };

        window.addEventListener(CUSTOM_EVENTS.INFORMACION_ALUMNO_DIALOG_SET_ID, handlerCustomEventSetId as EventListener);

        return () => {
            window.removeEventListener(CUSTOM_EVENTS.INFORMACION_ALUMNO_DIALOG_SET_ID, handlerCustomEventSetId as EventListener);
        };
    }, []);

    return (
        <DialogScroll open={open} onOpenChange={onOpenChange} contentClassName="sm:max-w-[700px]">
            <DialogHeader>
                <DialogTitle title={`Información de la solicitud ${id}`}>Información de la solicitud</DialogTitle>
                <DialogDescription>Esta sección muestra la información registrada de tu solicitud.</DialogDescription>
            </DialogHeader>
            <div>
                {solicitud ? (
                    <InformacionForAlumnoDialogContent solicitud={solicitud} />
                ) : (
                    <div className="text-center">
                        <Spinner className="inline-block" />
                    </div>
                )}
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Cerrar</Button>
                </DialogClose>
            </DialogFooter>
        </DialogScroll>
    );
}
