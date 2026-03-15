import FichaIngresantesCharts from '@/components/modules/ficha_ingresantes/charts';
import FichaIngresantesDataTable from '@/components/modules/ficha_ingresantes/datatable';
import TabsSelectPeriodo from '@/components/shared/tabs-select-periodo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import axios from 'axios';
import { Mail, MoreHorizontal, UserPlus } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
    {
        title: 'Ficha Ingresantes',
        href: route('ficha-ingresantes.index'),
    },
];
export default function Page() {
    const { t_periodo } = usePage<SharedData>().props;
    const [codperSelected, setCodperSelected] = useState<string | undefined>(undefined);

    const handleBulkStore = () => {
        if (!codperSelected) {
            toast.error('Por favor selecciona un periodo');
            return;
        }

        toast.promise(
            axios.post<{ count: number }>(route('ficha-ingresantes.bulk-store'), {
                codper: codperSelected,
            }),
            {
                loading: 'Agregando ingresantes masivamente...',
                success: (response) => {
                    window.dispatchEvent(new CustomEvent('refreshDataTable'));
                    return `Se agregaron ${response.data.count} ingresantes exitosamente`;
                },
                error: (error) => {
                    return error.response?.data?.message || 'Error al agregar ingresantes';
                },
            },
        );
    };

    const handleBulkMail = () => {
        if (!codperSelected) {
            toast.error('Por favor selecciona un periodo');
            return;
        }

        toast.promise(
            axios.post<{ count: number }>(route('ficha-ingresantes.bulk-mail'), {
                codper: codperSelected,
            }),
            {
                loading: 'Enviando correos masivamente...',
                success: (response) => {
                    return `Se enviaron ${response.data.count} correos exitosamente`;
                },
                error: (error) => {
                    return error.response?.data?.message || 'Error al enviar correos';
                },
            },
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head>
                <title>Ficha de Ingresantes</title>
            </Head>
            <div className="mb-6">
                <FichaIngresantesCharts selectedPeriod={codperSelected} />
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Ficha de Ingresantes</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 flex items-center justify-between">
                        <TabsSelectPeriodo periodos={t_periodo} onValueChange={setCodperSelected} />
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" disabled={!codperSelected} className="flex items-center gap-2">
                                    <MoreHorizontal className="h-4 w-4" />
                                    Acciones Masivas
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={handleBulkStore} disabled={!codperSelected}>
                                    <UserPlus className="mr-2 h-4 w-4" />
                                    Agregar ingresantes
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleBulkMail} disabled={!codperSelected}>
                                    <Mail className="mr-2 h-4 w-4" />
                                    Enviar correo a ingresantes
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <FichaIngresantesDataTable codperSelected={codperSelected} />
                </CardContent>
            </Card>
        </AppLayout>
    );
}
