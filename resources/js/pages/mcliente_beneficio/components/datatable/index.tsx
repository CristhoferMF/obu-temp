import DT from '@/lib/datatable';
import { Config, ConfigColumns } from 'datatables.net-dt';
import DataTable, { DataTableRef } from 'datatables.net-react';
import { useEffect, useState } from 'react';
import DialogEditBeneficio from '../dialog-edit-beneficio';
import DropdownAcciones from '../dropdown-acciones';

// eslint-disable-next-line
DataTable.use(DT);

const columns: ConfigColumns[] = [
    {
        data: 'id',
    },
    { data: 'desc_esc', name: 't_escuela.desc_esc' },
    { data: 'alumno', name: 'm_cliente.alumno', className: 'min-w-42' },
    { data: 'nummat' },
    { data: 'escala' },
    { data: 'cod_beca', visible: false },
    { data: 'desc_beca', name: 't_beneficio_beca.desc_beca' },
    { data: 'tipo_motivo', name: 't_beneficio_motivo.cod_motivo' },
    { data: 'desc_motivo', name: 't_beneficio_motivo.desc_motivo' },
    { data: 'nro_cred_mat' },
    { data: 'nro_cur_mat' },
    { data: 'nro_cur_apr' },
    { data: 'nro_cur_des' },
    { data: 'prom_gen' },
    { data: 'prom_sem' },
    { data: 'codper' },
    { data: 'nivel' },
    { data: 'cond_mat' },
    { name: 'acciones', searchable: false, orderable: false },
];
export type BeneficioRow = {
    id: number;
    cod_beca: string;
    alumno: string;
    cod_motivo: string;
};
type Props = {
    tableRef?: React.RefObject<DataTableRef | null>;
    pagingType?: Config['pagingType'];
    paging?: Config['paging'];
    searching?: Config['searching'];
    // eslint-disable-next-line
    handleData: (data: any) => void;
};
export const RELOAD_M_CLIENTE_BENEFICIO_DATATABLE_EVENT = 'reload_m_cliente_beneficio_datatable_event';

export default function MClienteBeneficioDataTable({ tableRef, pagingType, paging, searching, handleData }: Props) {
    const [showNewDialog, setShowNewDialog] = useState(false);
    const [beneficioSelected, setBeneficioSelected] = useState<BeneficioRow>();

    useEffect(() => {
        window.addEventListener(RELOAD_M_CLIENTE_BENEFICIO_DATATABLE_EVENT, () => {
            const dt = tableRef?.current?.dt();
            if (!dt) {
                return;
            }
            dt.ajax.reload(undefined, true);
        });
        return () => {
            window.removeEventListener(RELOAD_M_CLIENTE_BENEFICIO_DATATABLE_EVENT, () => {});
        };
    }, [tableRef]);

    return (
        <>
            <DialogEditBeneficio showDialog={showNewDialog} setShowDialog={setShowNewDialog} beneficio={beneficioSelected} />
            <DataTable
                ref={tableRef}
                slots={{
                    // eslint-disable-next-line
                    ['acciones']: (_: any, row: any) => (
                        <DropdownAcciones setShowNewDialog={setShowNewDialog} row={row} setBeneficio={setBeneficioSelected} />
                    ),
                }}
                options={{
                    pagingType,
                    paging,
                    searching,
                    processing: true,
                    serverSide: true,
                    scrollX: true,
                    ajax: {
                        url: route('api.mcliente_beneficio.datatable'),
                        dataSrc: 'data',
                        data: handleData,
                    },
                    order: [[0, 'desc']],
                }}
                columns={columns}
                className="display"
            >
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Escuela</th>
                        <th>Nombre</th>
                        <th>Num. Matrícula</th>
                        <th>Escala</th>
                        <th>Cod Beca</th>
                        <th>Beca</th>
                        <th>Tipo Motivo</th>
                        <th>Motivo</th>
                        <th>Cred. Mat.</th>
                        <th>Cursos Mat.</th>
                        <th>Cursos Aprob.</th>
                        <th>Cursos Desap.</th>
                        <th>Prom. Gral.</th>
                        <th>Prom. Sem.</th>
                        <th>Periodo</th>
                        <th>Nivel</th>
                        <th>Cond Mat</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody></tbody>
            </DataTable>
        </>
    );
}
