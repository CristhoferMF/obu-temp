export interface Observacion {
    id: number;
    tipo: string;
    solicitud_id: number;
    requisito_id?: number;
    observacion: string;
    estado: number;
    completed_at?: string;
    created_at: string;
    updated_at: string;
}

export interface TipoSolicitudBase {
    codMotivo: string;
    codBeca: string;
    className: string;
    descripcion: string;
    requisitos: {
        className: string;
        nombre: string;
        descripcion?: null;
        rules?: string;
    }[];
    condiciones: {
        errorMessage: string;
        message: string;
        successMessage: string;
        className: string;
    }[];
}
export type TipoSolicitudArray<T extends object = Record<string, unknown>> = TipoSolicitudBase & T;

export interface SolicitudBase {
    id: number;
    codper: string;
    nummat: string;
    iniciado_at: string;
    finalizado_at: string;
    comentarios_solicitud: string;
    cod_beca: string;
    cod_motivo: string;
    tipo_solicitud: string;
    tags: string[];
    estado: number;
    codper: string;
    nivel: string;
    [key: string]: unknown; // This allows for additional properties...
}

export type Solicitud<T extends object = Record<string>> = SolicitudBase & T;
