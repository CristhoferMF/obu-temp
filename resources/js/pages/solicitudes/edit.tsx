import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import OutlineCard from '@/components/ui/outline-card';
import { Textarea } from '@/components/ui/textarea';
import { TypographySmall } from '@/components/ui/typography';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import getEstadoRequisito from '@/services/getEstadoRequisito';
import { BreadcrumbItem, Observacion, Requisito, Solicitud, TBeneficioBeca, TBeneficioMotivo, TipoSolicitudArray, TPeriodo } from '@/types';
import { ESTADO_REQUISITO } from '@/utils/constants';
import { getAcceptFromMimesRule } from '@/utils/getAcceptFromMimesRule';
import { zodResolver } from '@hookform/resolvers/zod';
import { Head, Link, router } from '@inertiajs/react';
import axios, { AxiosError } from 'axios';
import { ClockIcon, SquareArrowOutUpRight, TextIcon, UserSquareIcon } from 'lucide-react';
import { DateTime } from 'luxon';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import z from 'zod';
import DatosSolicitante from '../../components/solicitudes/datos-solicitante';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
    {
        title: 'Solicitudes',
        href: route('solicitudes.alumno'),
    },
];

const formSchema = z.object({
    requisitos: z.array(
        z.object({
            id: z.number(),
            value: z.file(),
        }),
    ),
});

type Props = {
    observaciones: Observacion[];
    requisitos: Requisito[];
    solicitud: Solicitud<{
        periodo: TPeriodo;
        t_beneficio_beca: TBeneficioBeca;
        t_beneficio_motivo: TBeneficioMotivo;
        tipo_solicitud_array: TipoSolicitudArray;
    }> & { m_cliente: { alumno: string; ap: string; am: string; nom1: string; nom2: string; nom3: string; nummat: string; mail_inst: string } };
};
export default function SolicitudesEdit({ solicitud, requisitos, observaciones }: Props) {
    const { m_cliente: mCliente, t_beneficio_motivo } = solicitud;
    const newBreadcrumbs: BreadcrumbItem[] = [
        ...breadcrumbs,
        {
            title: `${solicitud.id} | ${mCliente?.alumno}`,
            href: route('solicitudes.show', solicitud.id),
        },
    ];

    const reqFile = requisitos.filter((req) => req.can_update as boolean);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            requisitos: reqFile.map((req) => ({
                id: req.id,
                value: undefined,
            })),
        },
    });

    const getObservacionesByReq = (req: Requisito) => {
        const obs = observaciones.filter(({ requisito_id }) => requisito_id === req.id);
        if (req.estado === ESTADO_REQUISITO.OBSERVADO) {
            return obs.filter(({ completed_at }) => !completed_at);
        }
        if (req.estado === ESTADO_REQUISITO.RECHAZADO) {
            return obs.length ? [obs[obs.length - 1]] : [];
        }
        return [];
    };

    const hasObservacionesByReq = (req: Requisito) => {
        return getObservacionesByReq(req).length > 0;
    };

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        await toast.promise(
            async () => {
                const formData = new FormData();
                formData.append('_method', 'PUT');
                data.requisitos.forEach((req, index) => {
                    formData.append(`requisitos[${index}][value]`, req.value);
                    formData.append(`requisitos[${index}][id]`, req.id.toString());
                });
                await axios.post(route('api.solicitudes.update', solicitud.id), formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });
            },
            {
                loading: 'Actualizando solicitud...',
                success: 'Solicitud actualizada exitosamente',
                error: (err: Error) => {
                    if (err instanceof AxiosError && err.response?.data.message) {
                        return err.response?.data.message;
                    }
                    return 'Ocurrió un error al actualizar la solicitud';
                },
            },
        );

        form.setValue('requisitos', []);
        router.visit(route('solicitudes.alumno'));
    };

    return (
        <AppLayout breadcrumbs={newBreadcrumbs}>
            <Head title="Editar solicitud" />
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-2">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <OutlineCard>
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <h1 className="mb-1 text-xl font-bold tracking-tight text-primary">
                                        Editar Solicitud | Periodo {solicitud.periodo.abrev_codper}
                                    </h1>
                                    <p className="text-sm">A continuación complete el formulario con los campos requeridos:</p>
                                </div>
                                <div className="flex items-center gap-2 text-right">
                                    <ul>
                                        <li className="font-bold">{mCliente.alumno}</li>
                                        <li>
                                            {t_beneficio_motivo.tipo_motivo} / {t_beneficio_motivo.desc_motivo}
                                        </li>
                                    </ul>
                                    <UserSquareIcon className="size-14 text-gray-600" strokeWidth={0.5} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-10 xl:grid-cols-2">
                                <div>
                                    <h2 className="mb-5 border-b pb-3 text-xl font-bold tracking-tight text-foreground">Datos del solicitante</h2>
                                    <DatosSolicitante mCliente={mCliente} solicitud={solicitud} />
                                </div>
                                <div>
                                    <h2 className="mb-5 border-b pb-3 text-xl font-bold tracking-tight text-foreground">Datos de la solicitud</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <Label className="mb-1 inline-block">Comentarios del solicitante:</Label>
                                            <Textarea disabled rows={5} value={solicitud.comentarios_solicitud} />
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
                                        <div className="space-y-4">
                                            {requisitos.map((requisito) => (
                                                <div key={requisito.id} className="space-y-2">
                                                    <div className="rounded-lg bg-muted p-4 text-sm">
                                                        <div className="flex items-center gap-2">
                                                            <div className="flex-1 pb-1">
                                                                <div className="inline-block max-w-sm text-sm font-medium">{requisito.nombre}</div>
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
                                                    {hasObservacionesByReq(requisito) && (
                                                        <div className="mt-1 space-y-1 rounded-lg border px-4 py-2 text-sm">
                                                            {getObservacionesByReq(requisito).map((observacion) => (
                                                                <div key={observacion.id}>
                                                                    <div className="flex items-center justify-between space-y-1">
                                                                        <TextIcon className="mr-2 inline-block size-4 min-h-4 min-w-4" />
                                                                        <span className="flex-1 whitespace-pre-wrap">{observacion.observacion}</span>
                                                                        <p className="min-w-[160px] text-right text-xs">
                                                                            {DateTime.fromISO(observacion.created_at).toFormat('dd/MM/yyyy hh:mm a')}
                                                                            <ClockIcon className="ml-1 inline size-3" />
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                    {(requisito.can_update as boolean) && (
                                                        <div>
                                                            <FormField
                                                                control={form.control}
                                                                name={`requisitos.${reqFile.findIndex((req) => req.id === requisito.id)}.value`}
                                                                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                                                                render={({ field: { value, onChange, ...field } }) => (
                                                                    <FormItem className="grid w-full items-center">
                                                                        <FormControl>
                                                                            <Input
                                                                                type="file"
                                                                                accept={getAcceptFromMimesRule(requisito.rules as string)}
                                                                                required={requisito.rules?.includes('required')}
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
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" asChild>
                                    <Link href={route('solicitudes.alumno')}>Cancelar</Link>
                                </Button>
                                <Button type="submit">Actualizar Solicitud</Button>
                            </div>
                        </OutlineCard>
                    </form>
                </Form>
            </div>
        </AppLayout>
    );
}
