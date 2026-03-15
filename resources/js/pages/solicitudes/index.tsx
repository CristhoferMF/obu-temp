import DeleteDialog from '@/components/solicitudes/dialogs/delete-dialog';
import UpdateEstadoDialog from '@/components/solicitudes/dialogs/update-estado-dialog';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import DT from '@/lib/datatable';
import { BreadcrumbItem } from '@/types';
import { CUSTOM_EVENTS } from '@/utils/constants';
import { columns } from '@/utils/datatable/solicitudes-admin-columns';
import { Api } from 'datatables.net-dt';
import DataTable, { DataTableRef } from 'datatables.net-react';
import { DateTime } from 'luxon';
import { useEffect, useRef, useState } from 'react';
import AccionesCell from '../../components/solicitudes/cells/acciones-cell';
import EstadoCell from '../../components/solicitudes/cells/estado-cell';
import MotivosSelect from '../mcliente_beneficio/components/motivos-select';
import TipoMotivosSelect from '../mcliente_beneficio/components/tipo-motivos-select';

// eslint-disable-next-line
DataTable.use(DT);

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

type Filters = {
    cod_tipmot: string;
    cod_descmot: string;
};
export default function SolicitudesIndex() {
    const tableRef = useRef<DataTableRef>(null);
    const [filters, setFilters] = useState<Filters>({
        cod_tipmot: '',
        cod_descmot: '',
    });

    const setFilter = (key: string, value: string) => {
        setFilters({
            ...filters,
            [key]: value,
        });
    };

    useEffect(() => {
        const dt = tableRef.current?.dt();
        if (!dt) {
            return;
        }
        // eslint-disable-next-line
        const settings = dt.settings()[0] as any;
        // eslint-disable-next-line
        settings.ajax.data = function (data: any) {
            data.filters = {
                ...filters,
            };
        };
        dt.ajax.reload(undefined, true);
    }, [filters]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="grid grid-cols-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-primary">Listado de Solicitudes</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-col flex-wrap gap-2 lg:flex-row">
                            <div className="lg:w-52">
                                <TipoMotivosSelect
                                    onValueChange={(value) => {
                                        if (value === 'all') {
                                            setFilters({
                                                ...filters,
                                                cod_tipmot: '',
                                                cod_descmot: '',
                                            });
                                            return;
                                        }
                                        setFilters({
                                            ...filters,
                                            cod_tipmot: value,
                                            cod_descmot: '',
                                        });
                                    }}
                                    value={filters.cod_tipmot}
                                />
                            </div>
                            <div className="lg:w-52">
                                <MotivosSelect
                                    onValueChange={(value) => {
                                        if (value === 'all') {
                                            setFilter('cod_descmot', '');
                                            return;
                                        }
                                        setFilter('cod_descmot', value);
                                    }}
                                    value={filters.cod_descmot}
                                    cod_tipmot={filters.cod_tipmot}
                                />
                            </div>
                        </div>
                        <div className="text-sm">
                            <DataTable
                                className="display"
                                ref={tableRef}
                                onInit={({ dt }: { dt: Api }) => {
                                    const handlerCustomEventRefreshTable = () => {
                                        dt.ajax.reload(undefined, true);
                                    };
                                    window.addEventListener(CUSTOM_EVENTS.REFRESH_TABLE, handlerCustomEventRefreshTable as EventListener);
                                }}
                                slots={{
                                    iniciado_at: (iniciado_at: string) => {
                                        return DateTime.fromISO(iniciado_at).toFormat('dd/MM/yyyy | hh:mm a');
                                    },
                                    finalizado_at: (finalizado_at: string | undefined) => {
                                        if (!finalizado_at) {
                                            return '';
                                        }
                                        return DateTime.fromISO(finalizado_at).toFormat('dd/MM/yyyy | hh:mm a');
                                    },
                                    estado: (estado: number) => {
                                        return <EstadoCell estado={estado} />;
                                    },
                                    acciones: (
                                        _: undefined,
                                        { can_update_estado: canUpdateEstado, id }: { id: number; can_update_estado: boolean },
                                    ) => {
                                        return <AccionesCell id={id} canUpdateEstado={canUpdateEstado} />;
                                    },
                                    tags: (tags: string[]) => {
                                        return (
                                            <>
                                                {tags.map((tag) => (
                                                    <Badge key={tag} variant="outline" className="text-foreground/70">
                                                        {tag}
                                                    </Badge>
                                                ))}
                                            </>
                                        );
                                    },
                                }}
                                options={{
                                    scrollX: true,
                                    ajax: {
                                        url: route('api.solicitudes.datatable'),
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
                                        <th>Periodo</th>
                                        <th>Num. Matrícula</th>
                                        <th>DNI</th>
                                        <th>Alumno</th>
                                        <th>Beca</th>
                                        <th>Tipo de Motivo</th>
                                        <th>Motivo</th>
                                        <th>Fecha Solicitud</th>
                                        <th>Fecha Finalización</th>
                                        <th>Etiquetas</th>
                                        <th>Estado</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                            </DataTable>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <DeleteDialog />
            <UpdateEstadoDialog />
        </AppLayout>
    );
}
