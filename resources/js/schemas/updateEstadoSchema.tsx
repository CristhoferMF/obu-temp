import { z } from '@/lib/zod';
import { ESTADO_REQUISITO } from '@/utils/constants';

const updateEstadoSchema = z
    .object({
        estado: z.enum([ESTADO_REQUISITO.APROBADO.toString(), ESTADO_REQUISITO.RECHAZADO.toString()], {
            error: 'Opción inválida: se esperaba una de "Aprobado" o "Rechazado"',
        }),
        // required_if estado = OBSERVADO
        observacion: z.string().optional(),
    })
    .refine(
        (data) => {
            if (data.estado === ESTADO_REQUISITO.RECHAZADO.toString()) {
                return !!data.observacion;
            }
            return true;
        },
        {
            message: 'El campo observación es obligatorio cuando el estado es "Rechazado"',
            path: ['observacion'], // Associate the error with the 'observacion' field
        },
    );

export default updateEstadoSchema;
