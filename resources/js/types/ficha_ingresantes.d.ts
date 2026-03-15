export type FichaIngresante = {
    id: number;
    nummat: string;
    codper: string;
    created_at: string;
    notified_at: string;
    completed_at: string;
    updated_at: string;
};

export type FichaIngresanteAlumno = {
    id: number;
    ficha_ingresante_id: string;
    cod_est_civ: string;
    sexo: 'M' | 'F';
    cel: string;
    tel?: string;
    mail_pers: string;
    ubigeo_dom: string;
    dir_dom: string;
    is_alt_ubigeo: boolean;
    ubigeo_alt?: string;
    dir_alt?: string;
    cod_inst_proc: string;
    inst_proc: string;
    has_trabajo: boolean;
    dir_trabajo?: string;
    if_aporta_pension: boolean;
    cod_seg_med: string;
    cod_sang: string;
    if_discapacidad: boolean;
    if_enfermedad: boolean;
    if_hermanos: boolean;
    hermanos_comentario?: string;
    comentarios?: string;
    created_at: string;
    updated_at: string;
};

export type FichaIngresantePariente = {
    id: number;
    ficha_ingresante_id: string;
    ap: string;
    am: string;
    nombres: string;
    fec_nac: string;
    tipo_parentesco: string;
    cod_est_civ: string;
    ocupacion?: string;
    centro_ocupacion?: string;
    dir_ocupacion?: string;
    celular: string;
    is_paga_pension: boolean;
    created_at: string;
    updated_at: string;
};
