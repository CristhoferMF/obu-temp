import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import OutlineCard from '@/components/ui/outline-card';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { TypographySmall } from '@/components/ui/typography';
import useAuth from '@/hooks/use-auth';
import AppLayout from '@/layouts/app-layout';
import { jsonToFormData } from '@/lib/jsonToFormData';
import { cn } from '@/lib/utils';
import { TBeneficioMotivo, TPeriodo } from '@/types';
import { ADJUNTO_TIPO_REQUISITO } from '@/utils/constants';
import { getAcceptFromMimesRule } from '@/utils/getAcceptFromMimesRule';
import { zodResolver } from '@hookform/resolvers/zod';
import { Head, Link, router, usePrefetch } from '@inertiajs/react';
import { TooltipArrow } from '@radix-ui/react-tooltip';
import axios from 'axios';
import { UserSquareIcon } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

type Props = {
    periodo: TPeriodo;
    tipoSolicitud: {
        className: string;
        codBeca?: string;
        requisitos: {
            nombre: string;
            descripcion: string;
            rules: string;
            className: string;
        }[];
        tBeneficioMotivo: TBeneficioMotivo;
    };
};

const formSchema = z.object({
    tipoSolicitudClassName: z.string(),
    comentarios_solicitud: z.string(),
    requisitos: z.array(z.file()),
    codper: z.string(),
});

export default function Renovar(props: Props) {
    const { user } = useAuth();
    const { flush } = usePrefetch();
    const {
        tipoSolicitud,
        periodo: { abrev_codper, codper },
    } = props;
    const { tBeneficioMotivo, requisitos } = tipoSolicitud;

    const [renderFieldUUID, setRenderFieldUUID] = useState(crypto.randomUUID());

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            tipoSolicitudClassName: tipoSolicitud.className,
            codper,
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        toast.promise(
            async () => {
                const formData = jsonToFormData(values);
                await axios.post(route('api.solicitudes.store_renovar'), formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });
                form.setValue('requisitos', []);
                form.setValue('comentarios_solicitud', '');

                setRenderFieldUUID(crypto.randomUUID());
                flush();

                router.visit(route('solicitudes.alumno'));
            },
            {
                loading: 'Creando solicitud...',
                success: 'Solicitud creada exitosamente',
                error: (error: Error) => {
                    if (axios.isAxiosError(error)) {
                        return error.response?.data.message;
                    }
                    return error.message;
                },
            },
        );
    }

    return (
        <AppLayout>
            <Head title="Renovar Beneficio" />
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-2">
                <Form {...form}>
                    <OutlineCard asChild>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <h1 className="mb-1 text-xl font-bold tracking-tight text-primary">Renovar Beneficio | Periodo {abrev_codper}</h1>
                                    <p className="text-sm">A continuación complete el formulario con los campos requeridos:</p>
                                </div>
                                <div className="flex items-center gap-2 text-right">
                                    <ul>
                                        <li className="font-bold">{user.m_cliente?.alumno}</li>
                                        <li>
                                            {tBeneficioMotivo.tipo_motivo} / {tBeneficioMotivo.desc_motivo}
                                        </li>
                                    </ul>
                                    <UserSquareIcon className="size-14 text-gray-600" strokeWidth={0.5} />
                                </div>
                            </div>
                            <div>
                                <FormField
                                    control={form.control}
                                    name="comentarios_solicitud"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="mb-1 block">Fundamento de la solicitud</FormLabel>
                                            <FormControl>
                                                <Textarea {...field} rows={5} required placeholder="Escriba el fundamento de la solicitud" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="rounded-lg border border-[#0779ac]/20 bg-custom-lightblue px-6 py-4 text-[#0779ac]">
                                <p className="mb-2 font-bold">Requisitos:</p>
                                <ul className="list-inside list-disc text-sm">
                                    {requisitos?.map((requisito, index) => {
                                        switch (requisito.className) {
                                            case ADJUNTO_TIPO_REQUISITO:
                                                return (
                                                    <li key={index}>
                                                        <Tooltip>
                                                            <TooltipTrigger className="font-medium">{requisito.nombre}.</TooltipTrigger>
                                                            <TooltipContent side="left">
                                                                <TooltipArrow />
                                                                <span>Formato {getAcceptFromMimesRule(requisito.rules ?? '')}</span>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                        {requisito.descripcion && (
                                                            <span className="ml-5 block pt-1 pb-2 opacity-85">{requisito.descripcion}</span>
                                                        )}
                                                    </li>
                                                );
                                            default:
                                                return null;
                                        }
                                    })}
                                </ul>
                            </div>
                            <TypographySmall asChild>
                                <p>
                                    Puedes descargar el formato de solicitud en el siguiente enlace:
                                    <Button variant="link" size="sm" asChild>
                                        <a href="/docs/solicitud-2025.pdf" target="_blank" rel="noopener noreferrer">
                                            Descargar formato
                                        </a>
                                    </Button>
                                </p>
                            </TypographySmall>
                            <ul className={cn('grid grid-cols-1 gap-6', { '!grid-cols-2': requisitos.length >= 2 })}>
                                {requisitos.map((requisito, index) => {
                                    switch (requisito.className) {
                                        case ADJUNTO_TIPO_REQUISITO:
                                            return (
                                                <FormField
                                                    key={`${renderFieldUUID}-${index}`}
                                                    control={form.control}
                                                    name={`requisitos.${index}`}
                                                    // eslint-disable-next-line @typescript-eslint/no-unused-vars
                                                    render={({ field: { value, onChange, ...field } }) => (
                                                        <FormItem className="grid w-full max-w-xl items-center">
                                                            <FormLabel className="mb-1 text-foreground/90">
                                                                {requisito.rules.includes('required') && (
                                                                    <span className="mr-1 inline text-primary">*</span>
                                                                )}
                                                                {requisito.nombre}
                                                            </FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type="file"
                                                                    accept={getAcceptFromMimesRule(requisito.rules)}
                                                                    required={requisito.rules.includes('required')}
                                                                    onChange={(e) => {
                                                                        const file = e.target.files?.[0] ?? null;
                                                                        onChange(file as unknown as File);
                                                                    }}
                                                                    {...field}
                                                                />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            );
                                        default:
                                            return null;
                                    }
                                })}
                            </ul>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" asChild>
                                    <Link href={route('solicitudes.alumno')}>Cancelar</Link>
                                </Button>
                                <Button type="submit">Enviar Solicitud</Button>
                            </div>
                        </form>
                    </OutlineCard>
                </Form>
            </div>
        </AppLayout>
    );
}
