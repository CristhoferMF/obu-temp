import TextLink from '@/components/text-link';
import OutlineCard from '@/components/ui/outline-card';
import AppLayout from '@/layouts/app-layout';
import { Solicitud, TBeneficioBeca, TBeneficioMotivo, TipoSolicitudArray, TPeriodo } from '@/types';
import { Head } from '@inertiajs/react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { UserSquareIcon } from 'lucide-react';

type Props = {
    solicitud: Solicitud<{
        t_beneficio_beca: TBeneficioBeca;
        t_beneficio_motivo: TBeneficioMotivo;
        tipo_solicitud_array: TipoSolicitudArray;
        m_cliente: { alumno: string } | undefined;
    }>;
    periodo: TPeriodo;
};
export default function RenovarExists({ solicitud, periodo }: Props) {
    const { m_cliente: cliente, t_beneficio_beca, t_beneficio_motivo } = solicitud;
    return (
        <AppLayout>
            <Head title="Error al renovar" />
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-2">
                <OutlineCard>
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h1 className="mb-1 text-xl font-bold tracking-tight text-primary">Beneficio | Periodo {periodo.abrev_codper}</h1>
                        </div>
                        <div className="flex items-start gap-2 text-right">
                            <ul>
                                <li className="font-bold">{cliente?.alumno}</li>
                                <li>
                                    {t_beneficio_motivo.tipo_motivo} / {t_beneficio_motivo.desc_motivo} / {t_beneficio_beca.desc_beca}
                                </li>
                            </ul>
                            <UserSquareIcon className="-mt-1 size-14 text-gray-600" strokeWidth={0.5} />
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center pb-12">
                        <div>
                            <DotLottieReact
                                src="https://lottie.host/deea65b5-dc96-4578-ab5b-11a406afe6e3/v5vapDcwJk.lottie"
                                height={150}
                                width={150}
                                loop
                                autoplay
                            />
                        </div>
                        <h3 className="mb-1 text-2xl font-bold tracking-tight">No es posible crear una nueva solicitud</h3>
                        <p className="max-w-md text-center text-sm">
                            Ya cuenta con una solicitud en el periodo {periodo.abrev_codper}. Puede revisar sus solicitudes en la opción&nbsp;
                            <span className="inline whitespace-nowrap">
                                <TextLink href={route('solicitudes.alumno')} className="text-primary">
                                    Estado de solicitudes
                                </TextLink>
                            </span>
                        </p>
                    </div>
                </OutlineCard>
            </div>
        </AppLayout>
    );
}
