import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { z } from '@/lib/zod';
import { ADJUNTO_TIPO_REQUISITO } from '@/utils/constants';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from '@inertiajs/react';
import axios, { AxiosError } from 'axios';
import { CheckCircleIcon, PlusCircleIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const schema = z.object({
    className: z.string().min(1, 'Seleccione un tipo de requisito'),
    nombre: z.string().min(1, 'Ingrese un nombre'),
    descripcion: z.string().optional(),
});
type Props = {
    solicitud_id: number;
    canUpdateEstado: boolean;
};
export default function CreateAdjuntoTipoRequisitoDialog({ solicitud_id, canUpdateEstado }: Props) {
    const [open, setOpen] = useState(false);
    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            className: ADJUNTO_TIPO_REQUISITO,
            nombre: '',
            descripcion: '',
        },
    });

    const onSubmit = (data: z.infer<typeof schema>) => {
        toast.promise(
            async () => {
                await axios.post(route('api.requisitos.store'), { ...data, solicitud_id });
                onOpenChange(false);
                router.reload({ only: ['requisitos'] });
            },
            {
                loading: 'Solicitando documento...',
                success: 'Documento solicitado exitosamente.',
                error: (e: Error) => {
                    if (e instanceof AxiosError) {
                        return <b>{e.response?.data.message}</b>;
                    }
                    return <b>No se pudo crear el documento.</b>;
                },
            },
        );
    };

    const onOpenChange = (open: boolean) => {
        if (!open) {
            form.reset();
        }
        setOpen(open);
    };

    return (
        <Dialog onOpenChange={onOpenChange} open={open}>
            <DialogTrigger asChild>
                <Button variant="default" className="w-28" disabled={!canUpdateEstado}>
                    <PlusCircleIcon className="size-4" />
                    <span>Solicitar</span>
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Solicitar documentos adicionales</DialogTitle>
                    <DialogDescription>Complete el formulario con los campos requeridos:</DialogDescription>
                </DialogHeader>
                <div>
                    <Form {...form}>
                        <form action="" id="create-adjunto-tipo-requisito-form" onSubmit={form.handleSubmit(onSubmit)}>
                            <div className="space-y-2">
                                <FormField
                                    control={form.control}
                                    name="nombre"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nombre</FormLabel>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="descripcion"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Descripción</FormLabel>
                                            <FormControl>
                                                <Textarea {...field} rows={2} className="resize-none" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </form>
                    </Form>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline" type="button">
                            Cancelar
                        </Button>
                    </DialogClose>
                    <Button type="submit" form="create-adjunto-tipo-requisito-form">
                        <CheckCircleIcon className="h-4 w-4" /> Aceptar
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
