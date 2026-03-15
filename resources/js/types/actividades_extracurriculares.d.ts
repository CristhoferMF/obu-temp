export type MCursoActExt = {
    id: number;
    desc_act: string;
    fec_ini?: string;
    fec_fin?: string;
    hor_ini?: string;
    hor_fin?: string;
};

export type InscripcionActividadExtra = {
    id: number;
    nummat: string;
    alumno: string;
    codper: string;
    m_curso_act_ext_id: number;
    created_at: string;
    updated_at: string;
};
