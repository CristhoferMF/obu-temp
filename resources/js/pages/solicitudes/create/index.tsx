import ComboBox from '@/components/combobox';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { MCliente, SharedData, TBeneficioMotivo, TipoSolicitudArray } from '@/types';
import arrayUniqueByKey from '@/utils/arrayUniqueByKey';
import { ADJUNTO_TIPO_REQUISITO } from '@/utils/constants';
import { getAcceptFromMimesRule } from '@/utils/getAcceptFromMimesRule';
import { Link, usePage } from '@inertiajs/react';
import { TooltipArrow } from '@radix-ui/react-tooltip';
import axios, { AxiosError } from 'axios';
import { UserSquareIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import CreateAlertDialog from './components/create-alert-dialog';

type Instance = {
    tipo_motivo: {
        cod_tipmot: TBeneficioMotivo['cod_tipmot'];
        tipo_motivo: TBeneficioMotivo['tipo_motivo'];
    };
    instances: TipoSolicitudArray<{
        tBeneficioMotivo: TBeneficioMotivo;
    }>[];
};
type Props = {
    instances: Instance[];
};
export default function CreateSolicitud({ instances }: Props) {
    const { t_beneficio_beca, auth, t_periodo } = usePage<SharedData>().props;
    const { user } = auth;

    const ref = useRef<HTMLButtonElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    const [codTipmot, setCodTipmot] = useState<string>('');
    const [codMotivo, setCodMotivo] = useState<string>('');
    const [codBeca, setCodBeca] = useState<string>('');
    const [selectedMCliente, setSelectedMCliente] = useState<MCliente>();

    const reset = () => {
        setCodTipmot('');
        setCodMotivo('');
        setCodBeca('');
        setSelectedMCliente(undefined);
    };

    const allInstances = instances.find((instance) => instance.tipo_motivo.cod_tipmot == codTipmot)?.instances;
    const uniqueMotivos = arrayUniqueByKey(allInstances ?? [], 'codMotivo');

    const becas = arrayUniqueByKey(allInstances?.filter((motivo) => motivo.codMotivo == codMotivo) ?? [], 'codBeca')
        .map(({ codBeca }) => t_beneficio_beca.find((beca) => beca.cod_beca == codBeca))
        .filter((beca) => !!beca);

    useEffect(() => {
        if (becas.length === 1) {
            setCodBeca(becas[0].cod_beca);
        }
    }, [becas]);

    const instance = allInstances?.find((motivo) => motivo.codMotivo == codMotivo && motivo.codBeca == codBeca);
    const { tBeneficioMotivo, requisitos } = instance ?? {};
    const periodo = t_periodo.at(0);

    const getMClientes = async (search: string, offset: number, size: number) => {
        const response = await axios.get(route('api.m_cliente.search'), {
            params: {
                search: search || 'A',
                offset,
                size,
            },
        });
        return response.data;
    };

    const handleSubmit = async () => {
        const body = {
            tipoSolicitudClassName: instance?.className,
            codper: periodo?.codper,
            nummat: selectedMCliente?.nummat,
            comentarios_solicitud: (document.getElementById('comentarios_solicitud') as HTMLTextAreaElement)?.value,
        };
        await toast.promise(
            async () => {
                if (ref.current) {
                    ref.current.disabled = true;
                }
                await axios.post(route('api.solicitudes.store'), body).finally(() => {
                    if (ref.current) {
                        ref.current.disabled = false;
                    }
                });
            },
            {
                loading: 'Creando solicitud...',
                success: 'Solicitud creada exitosamente',
                error: (err: Error) => {
                    if (err instanceof AxiosError && err.response?.data.message) {
                        return err.response?.data.message;
                    }
                    return 'Ocurrió un error al crear la solicitud';
                },
            },
        );
        reset();
    };

    return (
        <AppLayout>
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-primary">Tipo de solicitud</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-2 lg:grid-cols-4">
                            <div>
                                <ComboBox<MCliente>
                                    title="Alumno"
                                    valueKey="nummat"
                                    value={selectedMCliente}
                                    searchFn={getMClientes}
                                    renderText={(cliente) => cliente.alumno}
                                    renderOption={(cliente) => (
                                        <span className="flex flex-col gap-1">
                                            <span>{cliente.alumno}</span>
                                            <span className="text-xs text-muted-foreground">DNI o CE: {cliente.dni || cliente.ce || 'N/A'}</span>
                                            <span className="text-xs text-muted-foreground">Email: {cliente.mail_inst || 'N/A'}</span>
                                        </span>
                                    )}
                                    onChange={setSelectedMCliente}
                                />
                            </div>
                            <div className="lg:col-span-3"></div>
                            <div>
                                <Select
                                    onValueChange={(value) => {
                                        setCodTipmot(value);
                                        setCodMotivo('');
                                        setCodBeca('');
                                    }}
                                    value={codTipmot}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Filtrar por tipo de motivo" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-[40vh]">
                                        {instances.map(({ tipo_motivo }) => (
                                            <SelectItem key={tipo_motivo.cod_tipmot} value={tipo_motivo.cod_tipmot}>
                                                {tipo_motivo.tipo_motivo}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Select
                                    onValueChange={(value) => {
                                        setCodMotivo(value);
                                        setCodBeca('');
                                    }}
                                    value={codMotivo}
                                    disabled={!codTipmot}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Seleccionar motivo" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-[40vh]">
                                        {uniqueMotivos.map(({ tBeneficioMotivo: { cod_motivo, desc_motivo }, className }) => (
                                            <SelectItem key={className} value={cod_motivo}>
                                                {desc_motivo}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Select
                                    onValueChange={(value) => {
                                        setCodBeca(value);
                                    }}
                                    value={codBeca}
                                    disabled={!codMotivo || !codTipmot}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Seleccionar beca" />
                                    </SelectTrigger>
                                    <SelectContent className="max-h-[40vh]">
                                        {becas.map(({ cod_beca, desc_beca }) => (
                                            <SelectItem key={cod_beca} value={cod_beca}>
                                                {desc_beca}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                {tBeneficioMotivo && (
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between gap-2">
                                <div>
                                    <h1 className="mb-1 text-xl font-bold tracking-tight text-primary">
                                        Nuevo Beneficio | Periodo {periodo?.abrev_codper}
                                    </h1>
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
                            {instance?.descripcion && (
                                <div className="flex justify-start">
                                    <p className="text-xs text-pretty text-muted-foreground">{instance?.descripcion}</p>
                                </div>
                            )}
                        </CardHeader>
                        <CardContent className="space-y-4">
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
                            <div>
                                <Label className="mb-1 inline-block">Comentarios:</Label>
                                <Textarea rows={5} id="comentarios_solicitud" placeholder="Escriba aquí algún comentario sobre la solicitud" />
                            </div>
                            {(instance?.condiciones ?? []).length > 0 && (
                                <div className="mt-2.5">
                                    <Label className="mb-1">Condiciones de renovación:</Label>
                                    <Textarea rows={5} disabled value={instance?.condiciones.map((condicion) => condicion.message).join('\n')} />
                                </div>
                            )}
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" asChild>
                                    <Link href={route('solicitudes.index')}>Cancelar</Link>
                                </Button>

                                <Button ref={ref} type="submit" onClick={() => setIsOpen(true)}>
                                    Enviar Solicitud
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
            <CreateAlertDialog open={isOpen} onOpenChange={(open) => setIsOpen(open)} onSubmit={() => handleSubmit()} />
        </AppLayout>
    );
}
