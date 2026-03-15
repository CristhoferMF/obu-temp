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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import DT from '@/lib/datatable';
import { SharedData } from '@/types';
import { CUSTOM_EVENTS } from '@/utils/constants';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import DataTable, { DataTableRef } from 'datatables.net-react';
import { Trash } from 'lucide-react';
import { DateTime } from 'luxon';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

// eslint-disable-next-line
DataTable.use(DT);

const columns = [
    {
        data: 'id',
        title: 'ID',
    },
    {
        data: 'nummat',
        title: 'Num. Matrícula',
    },
    {
        data: 'alumno',
        title: 'Alumno',
        className: 'min-w-42',
        name: 'tmp_m_cliente.alumno',
    },
    {
        data: 'mail_inst',
        title: 'Correo institucional',
        name: 'tmp_m_cliente.mail_inst',
    },
    {
        data: 'mail_pers',
        title: 'Correo personal',
        name: 'tmp_m_cliente.mail_pers',
    },
    {
        data: 'cod_esc',
        title: 'Escuela',
    },
    {
        data: 'cod_beca',
        title: 'Beca',
        name: 'cod_beca',
    },
    {
        name: 'reglamento',
        title: 'Reglamento',
        searchable: false,
        orderable: false,
    },
    {
        data: 'cod_motivo',
        title: 'Motivo',
        name: 'cod_motivo',
    },
    {
        data: 'codper',
        title: 'Periodo',
    },
    {
        data: 'created_at',
        name: 'created_at',
        title: 'Fecha de creación',
    },
    {
        data: 'updated_at',
        name: 'updated_at',
        title: 'Fecha de actualización',
    },
    {
        name: 'acciones',
        title: 'Acciones',
        searchable: false,
        orderable: false,
    },
];
type AlertDeleteProps = {
    onSuccessDelete: (id: string) => void;
};
const AlertDelete = ({ onSuccessDelete }: AlertDeleteProps) => {
    const [id, setId] = useState<string>();
    const [openAlert, setOpenAlert] = useState(false);

    useEffect(() => {
        const customEventListener = (event: CustomEvent) => {
            setId(event.detail.id);
            setOpenAlert(true);
        };
        window.addEventListener(CUSTOM_EVENTS.DELETE_DIALOG_SET_ID, customEventListener as EventListener);
        return () => {
            window.removeEventListener(CUSTOM_EVENTS.DELETE_DIALOG_SET_ID, customEventListener as EventListener);
        };
    }, []);

    const handleDelete = () => {
        setOpenAlert(false);
        toast
            .promise(axios.post(route('api.candidatos.destroy', id), { _method: 'DELETE' }), {
                loading: 'Eliminando candidato...',
                success: 'Candidato eliminado correctamente',
                error: (error) => {
                    console.log(error);
                    return error.response?.data?.message ?? 'Error al eliminar candidato';
                },
            })
            .then(() => {
                onSuccessDelete(id as string);
                setId(undefined);
            });
    };

    return (
        <AlertDialog open={openAlert} onOpenChange={(value) => setOpenAlert(value)}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                    <AlertDialogDescription>Esta acción no se puede deshacer. Esto eliminará permanentemente el candidato.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Eliminar</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

type Props = {
    sapCodPeriodo: string;
    filters?: Record<string, string>;
    importRunning?: boolean;
};
const CandidatosDataTableSection = ({ sapCodPeriodo, filters = {}, importRunning = false }: Props) => {
    const { t_beneficio_beca, t_beneficio_motivo } = usePage<SharedData>().props;

    const table = useRef<DataTableRef>(null);

    const findBeca = (cod_beca: string) => {
        return t_beneficio_beca.find((beneficio_beca) => beneficio_beca.cod_beca === cod_beca);
    };

    const findMotivo = (cod_motivo: string) => {
        return t_beneficio_motivo.find((beneficio_motivo) => beneficio_motivo.cod_motivo === cod_motivo);
    };

    return (
        <>
            <Card>
                <CardHeader>
                    <div className="flex justify-between">
                        <div>
                            <CardTitle className="mb-2">Candidatos</CardTitle>
                            <CardDescription>Listado de candidatos </CardDescription>
                        </div>
                        <div>
                            {importRunning ? (
                                <Badge variant="outline" className="text-foreground">
                                    <div className="mr-2 size-2 animate-pulse rounded-full bg-amber-500"></div>
                                    Procesando importación
                                </Badge>
                            ) : (
                                ''
                            )}
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <DataTable
                        ref={table}
                        key={`datatable-${sapCodPeriodo}-${JSON.stringify({ filters })}`}
                        columns={columns}
                        className="display text-sm"
                        slots={{
                            ['cod_beca']: (value) => {
                                const beca = findBeca(value);
                                return beca ? beca.desc_beca : '';
                            },
                            ['cod_motivo']: (value) => {
                                const motivo = findMotivo(value);
                                return motivo ? motivo.desc_motivo : '';
                            },
                            ['reglamento']: (value, row) => {
                                const motivo = findMotivo(row.cod_motivo);
                                return motivo ? motivo.tipo_motivo : '';
                            },
                            ['created_at']: (value) => {
                                return DateTime.fromISO(value).toFormat('dd/MM/yyyy HH:mm:ss');
                            },
                            ['updated_at']: (value) => {
                                return DateTime.fromISO(value).toFormat('dd/MM/yyyy HH:mm:ss');
                            },
                            ['acciones']: (value, row: Record<string, string>) => {
                                return (
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon-sm"
                                            onClick={() => {
                                                window.dispatchEvent(new CustomEvent(CUSTOM_EVENTS.DELETE_DIALOG_SET_ID, { detail: { id: row.id } }));
                                            }}
                                        >
                                            <Trash />
                                        </Button>
                                    </div>
                                );
                            },
                        }}
                        options={{
                            processing: true,
                            serverSide: true,
                            scrollX: true,
                            ajax: {
                                url: route('api.candidatos.datatable'),
                                dataSrc: 'data',
                                data: (d: Record<string, string | Record<string, string>>) => {
                                    d.sap_codperiodo = sapCodPeriodo;
                                    d.filters = filters;
                                },
                            },
                            order: [[0, 'desc']],
                        }}
                    ></DataTable>
                </CardContent>
            </Card>
            <AlertDelete onSuccessDelete={() => table.current?.dt()?.ajax.reload(undefined, false)} />
        </>
    );
};

export default CandidatosDataTableSection;
