import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { CUSTOM_EVENTS } from '@/utils/constants';
import axios, { AxiosError } from 'axios';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

export default function DeleteDialog() {
    const [open, setOpen] = useState(false);
    const [id, setId] = useState<number | null>(null);

    const onOpenChange = (open: boolean) => {
        if (!open) {
            setId(null);
        }
        setOpen(open);
    };

    useEffect(() => {
        const handlerCustomEventSetId = (event: CustomEvent<number>) => {
            setId(event.detail);
            setOpen(true);
        };
        window.addEventListener(CUSTOM_EVENTS.DELETE_DIALOG_SET_ID, handlerCustomEventSetId as EventListener);
        return () => {
            window.removeEventListener(CUSTOM_EVENTS.DELETE_DIALOG_SET_ID, handlerCustomEventSetId as EventListener);
        };
    }, []);

    const handleDelete = async () => {
        toast.promise(
            async () => {
                await axios.post(route('api.solicitudes.destroy', id as number), {
                    _method: 'DELETE',
                });
                window.dispatchEvent(new CustomEvent(CUSTOM_EVENTS.REFRESH_TABLE));
            },
            {
                loading: 'Eliminando...',
                success: 'Solicitud eliminada',
                error: (e: Error) => {
                    if (e instanceof AxiosError) {
                        return e.response?.data.message;
                    }
                    return 'No se pudo eliminar la solicitud.';
                },
            },
        );
    };

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Desea eliminar la solicitud?</AlertDialogTitle>
                    <AlertDialogDescription>Para recuperar la solicitud debera contactar al administrador.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Eliminar</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
