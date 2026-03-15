import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

type Props = {
    mCliente: {
        nom1: string;
        nom2: string;
        nom3: string;
        ap: string;
        am: string;
        nummat: string;
        mail_inst: string;
    };
    solicitud: {
        nummat: string;
        codper: string;
        nivel: string;
        t_beneficio_beca: {
            desc_beca: string;
        };
        t_beneficio_motivo: {
            tipo_motivo: string;
            desc_motivo: string;
        };
        tipo_solicitud_array: {
            descripcion: string;
        };
    };
};
export default function DatosSolicitante({ mCliente, solicitud }: Props) {
    return (
        <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
            <div>
                <Label className="mb-1 inline-block">Nombres:</Label>
                <Input value={[mCliente.nom1, mCliente.nom2, mCliente.nom3].join(' ').trim()} disabled />
            </div>
            <div>
                <Label className="mb-1 inline-block">Apellidos:</Label>
                <Input value={[mCliente.ap, mCliente.am].join(' ').trim()} disabled />
            </div>
            <div>
                <Label className="mb-1 inline-block">Número de matrícula:</Label>
                <Input value={solicitud.nummat} disabled />
            </div>
            <div>
                <Label className="mb-1 inline-block">Email:</Label>
                <Input value={mCliente.mail_inst} disabled />
            </div>
            <div>
                <Label className="mb-1 inline-block">Periodo:</Label>
                <Input value={solicitud.codper} disabled />
            </div>
            <div>
                <Label className="mb-1 inline-block">Nivel:</Label>
                <Input value={solicitud.nivel} disabled />
            </div>
            <div className="col-span-full grid grid-cols-3 gap-x-5 gap-y-2.5">
                <div>
                    <Label className="mb-1 inline-block">Beneficio:</Label>
                    <Input value={solicitud.t_beneficio_beca.desc_beca} disabled />
                </div>
                <div>
                    <Label className="mb-1 inline-block">Tipo Motivo:</Label>
                    <Input value={solicitud.t_beneficio_motivo.tipo_motivo} disabled />
                </div>
                <div>
                    <Label className="mb-1 inline-block">Motivo Específico:</Label>
                    <Input value={solicitud.t_beneficio_motivo.desc_motivo} disabled />
                </div>
            </div>
            {solicitud.tipo_solicitud_array.descripcion && (
                <div className="col-span-2">
                    <Label className="mb-1 inline-block">Descripción:</Label>
                    <Textarea disabled rows={5} value={solicitud.tipo_solicitud_array.descripcion} className="resize-none" />
                </div>
            )}
        </div>
    );
}
