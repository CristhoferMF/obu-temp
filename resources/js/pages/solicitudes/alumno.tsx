import InformacionForAlumnoDialog from '@/components/solicitudes/dialogs/informacion-for-alumno';
import { Button } from '@/components/ui/button';
import OutlineCard from '@/components/ui/outline-card';
import AppLayout from '@/layouts/app-layout';
import DT from '@/lib/datatable';
import { BreadcrumbItem } from '@/types';
import { CUSTOM_EVENTS } from '@/utils/constants';
import { Link } from '@inertiajs/react';
import DataTable, { DataTableRef } from 'datatables.net-react';
import { InfoIcon, PencilIcon } from 'lucide-react';
import { DateTime } from 'luxon';
import { useRef } from 'react';
import EstadoCell from '../../components/solicitudes/cells/estado-cell';

// eslint-disable-next-line
DataTable.use(DT);

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
];

const columns = [
    {
        data: 'id',
        name: 'solicitudes.id',
    },
    {
        data: 'cod_beca',
        name: 'solicitudes.cod_beca',
    },
    {
        data: 'tipo_motivo',
        name: 'tmp_t_beneficio_motivo.tipo_motivo',
    },
    {
        data: 'desc_motivo',
        name: 'tmp_t_beneficio_motivo.desc_motivo',
    },
    {
        name: 'informacion', // slot
        orderable: false,
        searchable: false,
        width: '7rem',
        className: 'text-center',
    },
    {
        data: 'iniciado_at',
        name: 'iniciado_at', // slot
    },
    {
        data: 'finalizado_at',
        name: 'finalizado_at', // slot
    },
    {
        data: 'estado',
        name: 'estado', // slot
    },
    {
        name: 'acciones', // slot
        orderable: false,
        searchable: false,
    },
];
export default function AlumnoIndex() {
    const tableRef = useRef<DataTableRef>(null);
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="grid grid-cols-1">
                <OutlineCard>
                    <h1 className="mb-1 text-xl font-bold tracking-tight text-primary">Listado de Solicitudes</h1>
                    <div>
                        <div className="text-sm">
                            <DataTable
                                className="display"
                                ref={tableRef}
                                slots={{
                                    acciones: (data: string, row: { id: number; estado: number; can_update: boolean }) => {
                                        if (row.can_update) {
                                            return (
                                                <Button asChild variant="outline" size="icon">
                                                    <Link href={route('solicitudes.edit', row.id)} prefetch>
                                                        <PencilIcon className="h-4 w-4" />
                                                    </Link>
                                                </Button>
                                            );
                                        }
                                        return <></>;
                                    },
                                    informacion: (data: string, row: { id: number }) => {
                                        return (
                                            <Button
                                                variant="outline"
                                                onClick={() =>
                                                    window.dispatchEvent(
                                                        new CustomEvent(CUSTOM_EVENTS.INFORMACION_ALUMNO_DIALOG_SET_ID, { detail: row.id }),
                                                    )
                                                }
                                            >
                                                <InfoIcon className="h-4 w-4" /> Ver
                                            </Button>
                                        );
                                    },
                                    iniciado_at: (data: string) => {
                                        return DateTime.fromISO(data).toFormat('dd/MM/yyyy | hh:mm a');
                                    },
                                    finalizado_at: (data: string | undefined) => {
                                        if (!data) {
                                            return '';
                                        }
                                        return DateTime.fromISO(data).toFormat('dd/MM/yyyy');
                                    },
                                    estado: (data: number) => {
                                        return <EstadoCell estado={data} />;
                                    },
                                }}
                                options={{
                                    ajax: {
                                        url: route('api.solicitudes.alumno.datatable'),
                                    },
                                    processing: true,
                                    serverSide: true,
                                    order: [[0, 'desc']],
                                }}
                                columns={columns}
                            >
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Beca</th>
                                        <th>Tipo de Motivo</th>
                                        <th>Motivo</th>
                                        <th>Información</th>
                                        <th>Fecha Solicitud</th>
                                        <th>Fecha Finalización</th>
                                        <th>Estado</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                            </DataTable>
                        </div>
                    </div>
                </OutlineCard>
            </div>
            <InformacionForAlumnoDialog />
        </AppLayout>
    );
}
