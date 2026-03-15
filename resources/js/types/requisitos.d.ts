export interface Requisito {
    id: number;
    solicitud_id: string;
    className: ADJUNTO_TIPO_REQUISITO;
    nombre: string;
    descripcion?: string;
    rules?: string;
    value?: string;
    file_path?: string;
    file_name?: string;
    estado: number;
    [key: string]: unknown;
}
