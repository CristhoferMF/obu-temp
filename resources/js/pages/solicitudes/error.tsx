import OutlineCard from '@/components/ui/outline-card';
import useAuth from '@/hooks/use-auth';
import AppLayout from '@/layouts/app-layout';
import { TBeneficioBeca, TBeneficioMotivo, TPeriodo } from '@/types';
import { Head } from '@inertiajs/react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { UserSquareIcon } from 'lucide-react';

type Props = {
    action: 'renovar' | 'crear';
    periodo: TPeriodo;
    message?: string;
    tBeneficioMotivo?: TBeneficioMotivo;
    tBeneficioBeca?: TBeneficioBeca;
};
export default function SolicitudesError({ periodo, action, message, tBeneficioMotivo, tBeneficioBeca }: Props) {
    const { user } = useAuth();
    return (
        <AppLayout>
            <Head title="Error al renovar" />
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-2">
                <OutlineCard>
                    <div className="flex items-center justify-between gap-2">
                        <div>
                            <h1 className="mb-1 text-xl font-bold tracking-tight text-primary">
                                {action === 'renovar' ? 'Renovar Beneficio' : 'Crear Beneficio'} | Periodo {periodo.abrev_codper}
                            </h1>
                        </div>
                        <div className="flex items-center gap-2 text-right">
                            <ul>
                                <li className="font-bold">{user.m_cliente?.alumno}</li>
                                {tBeneficioMotivo && (
                                    <li>
                                        {tBeneficioMotivo.tipo_motivo} / {tBeneficioMotivo.desc_motivo} / {tBeneficioBeca?.desc_beca}
                                    </li>
                                )}
                            </ul>
                            <UserSquareIcon className="size-14 text-gray-600" strokeWidth={0.5} />
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center pb-12">
                        <div>
                            <DotLottieReact src="/images/error.lottie" height={150} width={150} loop autoplay />
                        </div>
                        <h3 className="mb-1 text-2xl font-bold tracking-tight">No es posible crear una nueva solicitud</h3>
                        <p className="text-sm">{message}</p>
                    </div>
                </OutlineCard>
            </div>
        </AppLayout>
    );
}
