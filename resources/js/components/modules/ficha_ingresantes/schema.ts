import z from 'zod';

export const schema = z
    .object({
        cod_est_civ: z.string().nonempty(),
        sexo: z.enum(['M', 'F']),
        cel: z
            .string()
            .regex(/^\d{9}$/, 'Must be exactly 9 digits')
            .nonempty(),
        tel: z.string(),
        mail_pers: z.email().nonempty(),
        ubigeo_dom: z.string().nonempty(),
        dir_dom: z.string().nonempty().max(255),
        is_alt_ubigeo: z.boolean(),
        ubigeo_alt: z.string().optional(),
        dir_alt: z.string().optional(),
        inst_proc: z.string().nonempty().max(255),
        cod_inst_proc: z.string().nonempty(),
        has_trabajo: z.boolean(),
        dir_trabajo: z.string().optional(),
        if_aporta_pension: z.boolean(),
        parientes: z
            .array(
                z.object({
                    id: z.string().nonempty(),
                    ap: z.string().nonempty(),
                    am: z.string().nonempty(),
                    nombres: z.string().nonempty(),
                    fec_nac: z.date().nonoptional(),
                    tipo_parentesco: z.string().nonempty(),
                    cod_est_civ: z.string().nonempty(),
                    ocupacion: z.string().optional(),
                    centro_ocupacion: z.string().optional(),
                    dir_ocupacion: z.string().optional(),
                    celular: z
                        .string()
                        .regex(/^\d{9}$/, 'Must be exactly 9 digits')
                        .nonempty(),
                    is_paga_pension: z.boolean(),
                }),
            )
            .optional(),
        cod_seg_med: z.string().nonempty(),
        cod_sang: z.string().nonempty(),
        if_discapacidad: z.boolean(),
        if_enfermedad: z.boolean(),
        if_hermanos: z.boolean(),
        hermanos_comentario: z.string().max(255).optional(),
        comentarios: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (data.is_alt_ubigeo) {
            if (!data.ubigeo_alt) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Campo requerido',
                    path: ['ubigeo_alt'],
                });
            }

            if (!data.dir_alt) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Campo requerido',
                    path: ['dir_alt'],
                });
            }
        }

        if (data.has_trabajo) {
            if (!data.dir_trabajo) {
                ctx.addIssue({
                    code: 'custom',
                    message: 'Campo requerido',
                    path: ['dir_trabajo'],
                });
            }
        }

        if (data.if_hermanos && !data.hermanos_comentario) {
            ctx.addIssue({
                code: 'custom',
                message: 'Campo requerido',
                path: ['hermanos_comentario'],
            });
        }
    });
