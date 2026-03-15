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
import { useEffect, useState } from 'react';

type Props = {
    handleClick: () => void;
};
export default function ImportAlertDialog({ handleClick }: Props) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handlerCustomEventOpen = () => {
            setOpen(true);
        };
        window.addEventListener(CUSTOM_EVENTS.ALERT_DIALOG_IMPORT, handlerCustomEventOpen as EventListener);
        return () => {
            window.removeEventListener(CUSTOM_EVENTS.ALERT_DIALOG_IMPORT, handlerCustomEventOpen as EventListener);
        };
    }, []);

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Desea importar los candidatos?</AlertDialogTitle>
                    <AlertDialogDescription>
                        Con esta acción se <b>eliminarán todos</b> los candidatos actuales para importar los nuevos.
                        <br />
                        Esta acción no se puede deshacer.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClick}>Importar</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
