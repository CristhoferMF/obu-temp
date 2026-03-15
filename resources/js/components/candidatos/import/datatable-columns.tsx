import { Button } from '@/components/ui/button';
import { TypographyP, TypographySmall } from '@/components/ui/typography';
import { cn } from '@/lib/utils';
import { ColumnDef } from '@tanstack/react-table';
import { ArrowUpDown } from 'lucide-react';

export type Row = {
    nummat?: string;
    dni: string;
    escuela: { raw: string; codigo: string; desc_esc: string };
    nombres: string;
    beca: { raw: string; cod_beca: string; desc_beca: string };
    reglamento: { raw: string; tipo_motivo: string };
    motivo: { raw: string; cod_motivo: string; desc_motivo: string };
    cond_mat?: string;
    codper?: string;
    nro_cur_apr?: number;
    nro_cur_des?: number;
    nro_cur_mat?: number;
};

export const columns: ColumnDef<Row>[] = [
    {
        header: 'N',
        cell: ({ row }) => row.index + 1,
    },
    {
        accessorKey: 'dni',
        header: 'DNI o CE',
    },
    {
        accessorKey: 'escuela',
        header: 'Escuela',
        cell: ({ row }) => (
            <TypographyP>
                {row.original.escuela.desc_esc}
                <TypographySmall className="block text-xs text-muted-foreground">{row.original.escuela.raw}</TypographySmall>
            </TypographyP>
        ),
    },
    {
        accessorKey: 'nombres',
        header: 'Apellidos y nombres',
    },
    {
        accessorKey: 'beca',
        header: 'Beneficio',
        cell: ({ row }) => (
            <TypographyP>
                {row.original.beca.desc_beca}
                <TypographySmall className="block text-xs text-muted-foreground">{row.original.beca.raw}</TypographySmall>
            </TypographyP>
        ),
    },
    {
        accessorKey: 'reglamento',
        header: 'Reglamento',
        cell: ({ row }) => (
            <TypographyP>
                {row.original.reglamento.tipo_motivo}
                <TypographySmall className={cn('block text-xs text-muted-foreground', !row.original.reglamento.tipo_motivo ? '!text-red-500' : '')}>
                    {row.original.reglamento.raw}
                </TypographySmall>
            </TypographyP>
        ),
    },
    {
        accessorKey: 'motivo',
        header: 'Motivo',
        cell: ({ row }) => (
            <TypographyP>
                {row.original.motivo.desc_motivo}
                <TypographySmall className={cn('block text-xs text-muted-foreground', !row.original.motivo.desc_motivo ? '!text-red-500' : '')}>
                    {row.original.motivo.raw}
                </TypographySmall>
            </TypographyP>
        ),
    },
    {
        accessorKey: 'cond_mat',
        header: ({ column }) => {
            return (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                    Cond. Mat.
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
    },
    {
        accessorKey: 'codper',
        header: ({ column }) => {
            return (
                <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
                    Últ. Periodo
                    <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            );
        },
    },
    {
        accessorKey: 'nro_cur_mat',
        header: 'Nro. Cursos Matriculados',
    },
    {
        accessorKey: 'nro_cur_apr',
        header: 'Nro. Cursos Aprobados',
    },
    {
        accessorKey: 'nro_cur_des',
        header: 'Nro. Cursos Desaprobados',
    },
];
