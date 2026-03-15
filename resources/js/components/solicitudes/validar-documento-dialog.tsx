import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Requisito } from '@/types';
import { ESTADO_REQUISITO } from '@/utils/constants';
import { Transition } from '@headlessui/react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import { CheckCircleIcon, MailCheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    requisito?: Requisito;
};
export default function ValidarDocumentoDialog({ open, requisito, onOpenChange }: Props) {
    const initialState = {
        estado: requisito?.estado === ESTADO_REQUISITO.PENDIENTE ? '' : requisito?.estado.toString(),
        observacion: '',
    };
    const [values, setValues] = useState(initialState);

    useEffect(() => {
        // reset values when dialog opens
        setTimeout(() => {
            setValues(initialState);
        }, 100);
        // eslint-disable-next-line
    }, [open]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (values.estado === '') {
            toast.error('Debe seleccionar un estado', {
                position: 'top-right',
            });
            return;
        }
        toast.promise(
            async () => {
                await axios.post(route('requisitos.updateEstado', requisito?.id as number), {
                    _method: 'PUT',
                    ...values,
                });
                router.reload({ only: ['requisitos', 'observaciones'] });
                onOpenChange(false);
            },
            {
                loading: 'Actualizando requisito...',
                success: 'Requisito actualizado correctamente',
                error: (error: Error) => {
                    if (axios.isAxiosError(error)) {
                        return error.response?.data.message;
                    }
                    return error.message;
                },
            },
        );
    };

    const isTextAreaRequired = values.estado === ESTADO_REQUISITO.OBSERVADO.toString() || values.estado === ESTADO_REQUISITO.RECHAZADO.toString();

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Validar entrega de documentos</DialogTitle>
                        <DialogDescription>¿Es conforme la entrega del documento adjunto?</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2 py-4">
                        <div className="relative rounded-lg border bg-gray-100">
                            <RadioGroup
                                className="flex flex-row justify-around gap-2 py-2.5"
                                value={values.estado}
                                onValueChange={(value) => setValues({ ...values, estado: value })}
                            >
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value={ESTADO_REQUISITO.APROBADO.toString()} id="aprobar" />
                                    <Label htmlFor="aprobar">Aprobar</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value={ESTADO_REQUISITO.OBSERVADO.toString()} id="observar" />
                                    <Label htmlFor="observar">Observar</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value={ESTADO_REQUISITO.RECHAZADO.toString()} id="rechazar" />
                                    <Label htmlFor="rechazar">Rechazar</Label>
                                </div>
                            </RadioGroup>
                        </div>

                        <div>
                            <Label htmlFor="observacion" className="mb-1 inline-block">
                                Observación
                            </Label>
                            <Textarea
                                id="observacion"
                                placeholder="Ingresar observación..."
                                required={isTextAreaRequired}
                                rows={5}
                                value={values.observacion}
                                onChange={(e) => setValues({ ...values, observacion: e.target.value })}
                            />
                        </div>

                        <Transition show={!!values.observacion}>
                            <div className="mt-4 transition duration-150 ease-in data-closed:opacity-0">
                                <Alert variant="info">
                                    <MailCheckIcon />
                                    <AlertTitle>Importante</AlertTitle>
                                    <AlertDescription>Este mensaje se notificará al solicitante.</AlertDescription>
                                </Alert>
                            </div>
                        </Transition>
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" type="button">
                                Cancelar
                            </Button>
                        </DialogClose>
                        <Button type="submit">
                            <CheckCircleIcon className="h-4 w-4" /> Aceptar
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
