import EstadoCell from '@/components/solicitudes/cells/estado-cell';
import CreateAdjuntoTipoRequisitoDialog from '@/components/solicitudes/dialogs/create-adjunto-tipo-requisito-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import MClienteBeneficioDataTable from '@/pages/mcliente_beneficio/components/datatable';
import getEstadoRequisito from '@/services/getEstadoRequisito';
import { BreadcrumbItem, MCliente, Observacion, Requisito, Solicitud, TBeneficioBeca, TBeneficioMotivo, TipoSolicitudArray, TPeriodo } from '@/types';
import { ESTADO_REQUISITO } from '@/utils/constants';
import { Head } from '@inertiajs/react';
import { ClockIcon, DownloadIcon, SquareArrowOutUpRight, TextIcon, UserSquareIcon } from 'lucide-react';
import { DateTime } from 'luxon';
import { useState } from 'react';
import DatosSolicitante from '../../components/solicitudes/datos-solicitante';
import ValidarDocumentoDialog from '../../components/solicitudes/validar-documento-dialog';
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
    {
        title: 'Solicitudes',
        href: route('solicitudes.index'),
    },
];

type Props = {
    observaciones: Observacion[];
    canUpdateEstado: boolean;
    requisitos: Requisito[];
    solicitud: Solicitud<{
        periodo: TPeriodo;
        t_beneficio_beca: TBeneficioBeca;
        t_beneficio_motivo: TBeneficioMotivo;
        tipo_solicitud_array: TipoSolicitudArray;
    }> & { m_cliente: MCliente };
};
export default function Show({ requisitos, solicitud, observaciones, canUpdateEstado }: Props) {
    const { m_cliente: mCliente, t_beneficio_motivo, tipo_solicitud_array } = solicitud;

    const [openDialog, setOpenDialog] = useState(false);
    const [requisitoSelected, setRequisitoSelected] = useState<Requisito>();

    const handleOpenDialog = (requisito: Requisito) => {
        setRequisitoSelected(requisito);
        setOpenDialog(true);
    };

    const onOpenChange = (open: boolean) => {
        if (!open) {
            setRequisitoSelected(undefined);
            setOpenDialog(false);
            return;
        }
    };

    const newBreadcrumbs: BreadcrumbItem[] = [
        ...breadcrumbs,
        {
            title: `${solicitud.id} | ${mCliente?.alumno}`,
            href: route('solicitudes.show', solicitud.id),
        },
    ];

    const getObservacionesByReq = (req: Requisito) => {
        const obs = observaciones.filter(({ requisito_id }) => requisito_id === req.id);
        if (req.estado === ESTADO_REQUISITO.OBSERVADO) {
            return obs.filter(({ completed_at }) => !completed_at);
        }
        if (req.estado === ESTADO_REQUISITO.RECHAZADO) {
            return obs.length ? [obs.reverse()[0]] : [];
        }
        return [];
    };

    const hasObservacionesByReq = (req: Requisito) => {
        return getObservacionesByReq(req).length > 0;
    };

    const data = {
        filters: {
            nummat: solicitud.m_cliente.nummat,
        },
    };

    console.log(data);

    return (
        <AppLayout breadcrumbs={newBreadcrumbs}>
            <Head title="Solicitud" />
            <div className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-4">
                <Card className="col-span-2">
                    <CardContent className="flex items-center justify-between gap-2">
                        <div>
                            <h1 className="mb-1 text-xl font-bold tracking-tight text-primary">
                                Beneficio | Periodo {solicitud.periodo.abrev_codper}
                            </h1>
                            <p className="text-sm">A continuación complete el formulario con los campos requeridos:</p>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                            <ul>
                                <li className="font-bold">{mCliente?.alumno}</li>
                                <li>
                                    {t_beneficio_motivo.tipo_motivo} / {t_beneficio_motivo.desc_motivo}
                                </li>
                            </ul>
                            <UserSquareIcon className="size-14 text-gray-600" strokeWidth={0.5} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Datos del solicitante</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <DatosSolicitante solicitud={solicitud} mCliente={mCliente} />
                        <div className="mt-2.5">
                            <Label className="mb-1">Condiciones de renovación:</Label>
                            <Textarea rows={5} disabled>
                                {tipo_solicitud_array.condiciones.map((condicion) => condicion.successMessage).join('\n')}
                            </Textarea>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between select-none">
                            <span>Datos de la solicitud</span>
                            <EstadoCell estado={solicitud.estado} />
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div>
                                <Label className="mb-1 inline-block">Comentarios del solicitante:</Label>
                                <Textarea disabled rows={5} value={solicitud.comentarios_solicitud} />
                            </div>
                            <div>
                                <div className="mb-5 flex items-center justify-between">
                                    <h2 className="text-lg font-bold tracking-tight text-foreground">Documentos</h2>
                                    <div className="text-right">
                                        <CreateAdjuntoTipoRequisitoDialog solicitud_id={solicitud.id} canUpdateEstado={canUpdateEstado} />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {requisitos.map((requisito) => (
                                        <div key={requisito.id}>
                                            <div className="rounded-lg bg-muted p-4 text-sm">
                                                <div className="flex items-center gap-2">
                                                    <div>
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            asChild
                                                            className={requisito.file_path ? '' : 'invisible'}
                                                        >
                                                            <a href={route('requisitos.download', requisito.id) + '?disposition=attachment'}>
                                                                <DownloadIcon className="size-4" />
                                                            </a>
                                                        </Button>
                                                    </div>
                                                    <div className="flex-1 pb-1">
                                                        <div className="inline-block max-w-sm text-sm font-medium">{requisito.nombre}</div>
                                                        <p className="text-xs text-gray-600">{requisito.descripcion}</p>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        {requisito.file_path && (
                                                            <Button asChild variant="outline">
                                                                <a href={route('requisitos.download', requisito.id)} target="_blank">
                                                                    <SquareArrowOutUpRight className="size-4" />
                                                                </a>
                                                            </Button>
                                                        )}
                                                        <Button
                                                            className="min-w-[120px]"
                                                            variant={canUpdateEstado ? 'outline' : 'ghost'}
                                                            disabled={canUpdateEstado ? getEstadoRequisito(requisito.estado).disabled : true}
                                                            onClick={() => handleOpenDialog(requisito)}
                                                        >
                                                            <span className={cn('font-semibold', getEstadoRequisito(requisito.estado).color)}>
                                                                {getEstadoRequisito(requisito.estado).label}
                                                            </span>
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                            {hasObservacionesByReq(requisito) && (
                                                <div>
                                                    {/* <Label className="inline-block text-foreground">Observaciones:</Label> */}
                                                    <div className="mt-1 space-y-1 rounded-lg border px-4 py-2 text-sm">
                                                        {getObservacionesByReq(requisito).map((observacion) => (
                                                            <div key={observacion.id} className="flex items-end justify-between space-y-1">
                                                                <p className="flex items-start gap-1">
                                                                    <TextIcon className="mr-2 inline-block size-4 min-h-4 min-w-4" />
                                                                    <span className="whitespace-pre-wrap">{observacion.observacion}</span>
                                                                </p>
                                                                <p className="min-w-[160px] text-right text-xs">
                                                                    <ClockIcon className="mr-1 inline size-3" />
                                                                    {DateTime.fromISO(observacion.created_at).toFormat('dd/MM/yyyy hh:mm a')}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Historico de Beneficios</CardTitle>
                        <CardDescription>Revisar la lista de beneficios aplicados a este estudiante.</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm">
                        <MClienteBeneficioDataTable
                            pagingType="simple"
                            searching={false}
                            handleData={(data) => {
                                data['filters'] = {
                                    nummat: solicitud.m_cliente.nummat,
                                };
                            }}
                        />
                    </CardContent>
                </Card>
            </div>
            <ValidarDocumentoDialog open={openDialog} requisito={requisitoSelected} onOpenChange={onOpenChange} />
        </AppLayout>
    );
}
