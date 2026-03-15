export const columns = [
    {
        data: 'id',
        name: 'solicitudes.id',
    },
    {
        data:'codper',
        name:'codper'
    },
    {
        data: 'nummat',
    },
    {
        data: 'dni',
        name: 'tmp_m_cliente.dni',
    },
    {
        data: 'alumno',
        name: 'tmp_m_cliente.alumno',
        width: '10rem',
    },
    {
        data: 'cod_beca',
        name: 'cod_beca',
    },
    {
        data: 'tipo_motivo',
        name: 'tmp_t_beneficio_motivo.tipo_motivo',
    },
    {
        data: 'desc_motivo',
        name: 'tmp_t_beneficio_motivo.desc_motivo',
        width: '10rem',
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
        data:'tags',
        name:'tags',
    },
    {
        data: 'estado',
        name: 'estado', // slot
        width: '7rem',
    },
    {
        name: 'acciones', // slot
        orderable: false,
        searchable: false,
    },
];
