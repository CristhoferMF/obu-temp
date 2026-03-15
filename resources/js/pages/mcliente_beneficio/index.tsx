import usePeriodo, { USE_PERIODO_KEY } from '@/hooks/use-periodo';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import ExportBeneficiosSection from './components/export-beneficios-section/export-beneficios-section';
import ListadoBeneficiosSection from './components/listado-beneficios-section/listado-beneficios-section';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
];

export default function Index() {
    const { t_periodo } = usePage<SharedData>().props;

    const { sapCodPeriodo, setSapCodPeriodo } = usePeriodo(
        USE_PERIODO_KEY,
        (() => {
            const activePeriodo = t_periodo.find((periodo) => periodo.estado);
            if (activePeriodo) {
                return activePeriodo.codper;
            }
            return t_periodo[0].codper;
        })(),
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="MClienteBeneficioIndex" />
            {sapCodPeriodo && (
                <div className="grid grid-cols-1 gap-2">
                    <ListadoBeneficiosSection sapCodPeriodo={sapCodPeriodo} setSapCodPeriodo={setSapCodPeriodo} />
                    <ExportBeneficiosSection sapCodPeriodo={sapCodPeriodo} />
                </div>
            )}
        </AppLayout>
    );
}
