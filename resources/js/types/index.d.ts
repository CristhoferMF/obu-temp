import { LucideIcon } from 'lucide-react';

export * from './actividades_extracurriculares';
export * from './ficha_ingresantes';
export * from './requisitos';
export * from './solicitudes';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | null;
    can?: boolean;
    isActive?: boolean;
    sub?: NavItem[];
    prefetch?: boolean;
    preserveState?: boolean;
}

export interface SharedData {
    jobs: {
        id: string;
        queue: string;
        payload: {
            createdAt: number;
            displayName: string;
        };
    }[];
    name: string;
    env: string;
    quote: { message: string; author: string };
    auth: Auth & {
        can: {
            solicitud: { [key: string]: boolean };
            inscripcion_actividad_extra: {
                viewAny: boolean;
            };
        };
    };
    sidebarOpen: boolean;
    t_periodo: TPeriodo[];
    t_beneficio_beca: TBeneficioBeca[];
    t_escuela: TEscuela[];
    t_beneficio_escala: TBeneficioEscala[];
    t_beneficio_motivo: TBeneficioMotivo[];
    t_estado_civil: TEstadoCivil[];
    t_sede: TSede[];
    [key: string]: unknown;
}

export interface User {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    is_admin: boolean;
    is_alumno: boolean;
    m_cliente?: {
        alumno: string;
    };
    [key: string]: unknown; // This allows for additional properties...
}

export interface TPeriodo {
    codper: string;
    abrev_codper: string;
    estado: boolean;
}

export interface TEscuela {
    codigo: string;
    desc_esc: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface TBeneficioBeca {
    cod_beca: string;
    desc_beca: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface TSede {
    cod_sede: string;
    desc_sede: string;
    [key: string]: unknown; // This allows for additional properties...
}

export interface TBeneficioEscala {
    cod_escala: string;
    desc_escala: string;
}

export interface TBeneficioMotivo {
    cod_motivo: string;
    cod_tipmot: string;
    tipo_motivo: string;
    cod_descmot: string;
    desc_motivo: string;
}

export interface TEstadoCivil {
    cod_est_civ: string;
    desc_est_civ: string;
}

export interface MCliente {
    nummat: string;
    alumno: string;
    ap: string;
    am: string;
    nom1: string;
    nom2: string;
    nom3: string;
    mail_inst: string;
    cel: string;
    dni: string;
    ce: string;
    [key: string]: string;
}

export interface MClienteBeneficio {
    id: number;
    cod_sede: string;
    cod_esc: string;
    nummat: string;
    escala: string;
    cod_beca: string;
    cod_motivo: string;
    nro_doc_beca: string;
    fec_doc_beca: string;
    prom_sem: number;
    prom_gen: number;
    nro_cred_mat: number;
    nro_cur_mat: number;
    nro_cur_apr: number;
    nro_cur_des: number;
    codper: string;
    nivel: string;
    cond_mat: string;
}
