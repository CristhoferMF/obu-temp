import { DataTable } from '@/components/ui/data-table';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { FichaIngresante } from '@/types/ficha_ingresantes';
import { useQuery } from '@tanstack/react-query';
import { ColumnDef } from '@tanstack/react-table';
import axios from 'axios';
import { DateTime } from 'luxon';
import { useEffect } from 'react';
import FichaIngresantesDataTableAcciones from '../datatable-acciones';

const columns: ColumnDef<
    FichaIngresante & {
        alumno: string;
        mail_inst: string;
        mail_pers: string;
    }
>[] = [
    {
        accessorKey: 'id',
        header: 'Id',
    },
    {
        accessorKey: 'nummat',
        header: 'Num. matrícula',
    },
    {
        accessorKey: 'alumno',
        header: 'Alumno',
    },
    {
        accessorKey: 'mail_inst',
        header: 'Mail institucional',
    },
    {
        accessorKey: 'mail_pers',
        header: 'Mail personal',
    },
    {
        accessorKey: 'notified_at',
        header: 'Fecha de notificación',
        cell: ({ row }) => {
            if (!row.original.notified_at) return;

            const notifiedAt = DateTime.fromISO(row.original.notified_at);
            return (
                <Tooltip>
                    <TooltipTrigger>{notifiedAt.toRelative()}</TooltipTrigger>
                    <TooltipContent>{notifiedAt.toLocaleString()}</TooltipContent>
                </Tooltip>
            );
        },
    },
    {
        accessorKey: 'completed_at',
        header: 'Fecha de completado',
        cell: ({ row }) => {
            if (!row.original.completed_at) return;

            const completedAt = DateTime.fromISO(row.original.completed_at);
            return (
                <Tooltip>
                    <TooltipTrigger>{completedAt.toRelative()}</TooltipTrigger>
                    <TooltipContent>{completedAt.toFormat('dd/MM/yyyy HH:mm:ss')}</TooltipContent>
                </Tooltip>
            );
        },
    },
    {
        accessorKey: 'codper',
        header: 'Periodo',
    },
    {
        accessorKey: 'created_at',
        header: 'Fecha de creación',
        cell: ({ row }) => {
            return DateTime.fromISO(row.original.created_at).toRelative();
        },
    },
    {
        accessorKey: 'updated_at',
        header: 'Fecha de actualización',
        cell: ({ row }) => {
            return DateTime.fromISO(row.original.updated_at).toRelative();
        },
    },
    {
        id: 'acciones',
        header: 'Acciones',
        cell: ({ row }) => {
            return <FichaIngresantesDataTableAcciones id={row.original.id} isCompleted={!!row.original.completed_at} />;
        },
    },
];

type Props = {
    codperSelected?: string;
};
export default function FichaIngresantesDataTable({ codperSelected }: Props) {
    const { data, isLoading, refetch } = useQuery({
        queryKey: ['ficha_ingresantes', 'codper', codperSelected],
        enabled: !!codperSelected,
        queryFn: () => axios.get(route('ficha-ingresantes.codper', codperSelected)).then((res) => res.data),
    });

    useEffect(() => {
        const handler = () => refetch();
        window.addEventListener('refreshDataTable', handler);
        return () => {
            window.removeEventListener('refreshDataTable', handler);
        };
    }, [refetch]);

    return (
        <div className={isLoading ? 'opacity-50' : ''}>
            <DataTable columns={columns} data={data || []} />
        </div>
    );
}
