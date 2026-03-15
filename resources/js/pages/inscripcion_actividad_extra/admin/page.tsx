import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable, TCustomFilter } from '@/components/ui/data-table';
import AppLayout from '@/layouts/app-layout';
import { InscripcionActividadExtra, MCliente, MCursoActExt } from '@/types';
import arrayUniqueByKey from '@/utils/arrayUniqueByKey';
import { ColumnDef } from '@tanstack/react-table';
import axios from 'axios';
import { Sheet } from 'lucide-react';
import { DateTime } from 'luxon';
import toast from 'react-hot-toast';

type Inscripcion = InscripcionActividadExtra & {
    m_curso_act_ext: MCursoActExt;
    cliente?: MCliente;
};
type Props = {
    inscripciones: Inscripcion[];
    mCursoActExt: MCursoActExt[];
};

const columns: ColumnDef<Inscripcion>[] = [
    {
        accessorKey: 'id',
        header: 'Id',
    },
    {
        accessorKey: 'nummat',
        header: 'Número de matrícula',
    },
    {
        accessorKey: 'cliente.alumno',
        header: 'Nombres',
    },
    {
        accessorKey: 'cliente.mail_inst',
        header: 'Correo Institucional',
    },
    {
        accessorKey: 'cliente.mail_pers',
        header: 'Correo Personal',
    },
    {
        id: 'actividad',
        accessorKey: 'm_curso_act_ext.desc_act',
        header: 'Actividad',
        cell: ({ row }) => {
            return (row.getValue('actividad') as string).replaceAll('_', ' ');
        },
    },
    {
        id: 'fecha_inicio',
        accessorKey: 'm_curso_act_ext.fec_ini',
        header: 'Fecha Inicio',
        cell: ({ row }) => {
            if (!row.original.m_curso_act_ext.fec_ini) return '';
            return DateTime.fromFormat(row.original.m_curso_act_ext.fec_ini, 'yyyy-MM-dd').toFormat('dd/MM/yyyy');
        },
    },
    {
        id: 'fecha_fin',
        accessorKey: 'm_curso_act_ext.fec_fin',
        header: 'Fecha Fin',
        cell: ({ row }) => {
            if (!row.original.m_curso_act_ext.fec_fin) return '';
            return DateTime.fromFormat(row.original.m_curso_act_ext.fec_fin, 'yyyy-MM-dd').toFormat('dd/MM/yyyy');
        },
    },
    {
        id: 'hora_inicio',
        accessorKey: 'm_curso_act_ext.hor_ini',
        header: 'Hora Inicio',
        cell: ({ row }) => {
            if (!row.original.m_curso_act_ext.hor_ini) return '';
            return DateTime.fromFormat(row.original.m_curso_act_ext.hor_ini, 'HH:mm:ss').toFormat('HH:mm');
        },
    },
    {
        id: 'hora_fin',
        accessorKey: 'm_curso_act_ext.hor_fin',
        header: 'Hora Fin',
        cell: ({ row }) => {
            if (!row.original.m_curso_act_ext.hor_fin) return '';
            return DateTime.fromFormat(row.original.m_curso_act_ext.hor_fin, 'HH:mm:ss').toFormat('HH:mm');
        },
    },
    {
        accessorKey: 'created_at',
        header: 'Fecha de inscripción',
        cell: ({ row }) => {
            return DateTime.fromISO(row.original.created_at).toFormat('dd/MM/yyyy HH:mm');
        },
    },
    {
        accessorKey: 'updated_at',
        header: 'Fecha de actualización',
        cell: ({ row }) => {
            return DateTime.fromISO(row.original.updated_at).toFormat('dd/MM/yyyy HH:mm');
        },
    },
];

export default function Page({ inscripciones, mCursoActExt }: Props) {
    const filters: TCustomFilter[] = [
        {
            type: 'select',
            id: 'actividad',
            options: arrayUniqueByKey(mCursoActExt, 'desc_act').map((item) => ({
                key: item.desc_act,
                label: item.desc_act,
                value: item.desc_act,
            })),
        },
        {
            type: 'date',
            id: 'fecha_inicio',
        },
        {
            type: 'date',
            id: 'fecha_fin',
        },
    ];

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        toast.promise(
            axios
                .post(
                    route('inscripcion-actividad-extra.export'),
                    {},
                    {
                        responseType: 'blob',
                    },
                )
                .then((response) => {
                    // Download file
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', 'inscripciones.xlsx');
                    document.body.appendChild(link);
                    link.click();
                }),
            {
                loading: 'Exportando resultados...',
                success: 'Resultados exportados correctamente',
                error: 'Error al exportar resultados',
            },
        );
    };

    return (
        <AppLayout>
            <div className="grid grid-cols-1">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            <div className="flex items-center justify-between">
                                Inscripción a Actividades Extracurriculares
                                <form onSubmit={handleSubmit}>
                                    <Button variant="outline">
                                        <Sheet className="h-4 w-4" />
                                        Exportar
                                    </Button>
                                </form>
                            </div>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <DataTable columns={columns} data={inscripciones} filters={filters} />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
