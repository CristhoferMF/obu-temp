import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import updateEstadoSchema from '@/schemas/updateEstadoSchema';
import { CUSTOM_EVENTS, ESTADO_REQUISITO } from '@/utils/constants';
import { Transition } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { CheckCircleIcon, MailCheckIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import z from 'zod';

export default function UpdateEstadoDialog() {
    const [open, setOpen] = useState(false);
    const [id, setId] = useState<number | null>(null);

    const form = useForm<z.infer<typeof updateEstadoSchema>>({
        resolver: zodResolver(updateEstadoSchema),
    });

    const onOpenChange = (open: boolean) => {
        if (!open) {
            setId(null);
            form.setValue('estado', ''); // reset radio group
            form.reset();
        }
        setOpen(open);
    };

    useEffect(() => {
        const handlerCustomEventSetId = (event: CustomEvent<number>) => {
            setId(event.detail);
            setOpen(true);
        };
        window.addEventListener(CUSTOM_EVENTS.UPDATE_ESTADO_DIALOG_SET_ID, handlerCustomEventSetId as EventListener);
        return () => {
            window.removeEventListener(CUSTOM_EVENTS.UPDATE_ESTADO_DIALOG_SET_ID, handlerCustomEventSetId as EventListener);
        };
    }, []);

    const onSubmit = async (data: z.infer<typeof updateEstadoSchema>) => {
        const body = {
            ...data,
            solicitud_id: id,
        };
        toast.promise(
            async () => {
                await axios.post(route('api.solicitudes.update_estado', id as number), {
                    ...body,
                    _method: 'PUT',
                });
                onOpenChange(false);
                window.dispatchEvent(new CustomEvent(CUSTOM_EVENTS.REFRESH_TABLE));
            },
            {
                loading: 'Actualizando estado...',
                success: 'Estado actualizado correctamente',
                error: (error: Error) => {
                    if (axios.isAxiosError(error)) {
                        return error.response?.data.message;
                    }
                    return error.message;
                },
            },
        );
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} id="update-estado-form">
                        <DialogHeader>
                            <DialogTitle>Actualizar estado</DialogTitle>
                            <DialogDescription>¿Desea actualizar el estado de la solicitud?</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-2 py-4">
                            <FormField
                                control={form.control}
                                name="estado"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl className="relative rounded-lg border bg-gray-100">
                                            <RadioGroup
                                                className="flex flex-row justify-around gap-2 py-2.5"
                                                onValueChange={field.onChange}
                                                defaultValue={field.value}
                                            >
                                                <FormItem className="flex items-center space-x-2">
                                                    <FormControl>
                                                        <RadioGroupItem className="mt-1" value={ESTADO_REQUISITO.APROBADO.toString()} />
                                                    </FormControl>
                                                    <FormLabel>Aprobado</FormLabel>
                                                </FormItem>
                                                <FormItem className="flex items-center space-x-2">
                                                    <FormControl>
                                                        <RadioGroupItem className="mt-1" value={ESTADO_REQUISITO.RECHAZADO.toString()} />
                                                    </FormControl>
                                                    <FormLabel>Rechazado</FormLabel>
                                                </FormItem>
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="observacion"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Mensaje</FormLabel>
                                        <FormControl>
                                            <Textarea {...field} placeholder="Ingresar mensaje..." className="min-h-40" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Transition show={!!form.watch('observacion')}>
                                <div className="mt-4 transition-opacity duration-300 ease-out data-closed:opacity-0">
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
                            <Button type="submit" form="update-estado-form">
                                <CheckCircleIcon className="h-4 w-4" /> Aceptar
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
