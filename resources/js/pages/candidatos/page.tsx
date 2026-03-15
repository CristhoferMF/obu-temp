import CandidatosDataTableSection from '@/components/candidatos/candidatos-datatable-section/candidatos-datatable-section';
import CodBecaFilter from '@/components/shared/cod-beca-filter';
import CodEscFilter from '@/components/shared/cod-esc-filter';
import TabsSelectPeriodo from '@/components/shared/tabs-select-periodo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field } from '@/components/ui/field';
import AppLayout from '@/layouts/app-layout';
import { SharedData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import MotivosSelect from '../mcliente_beneficio/components/motivos-select';
import TipoMotivosSelect from '../mcliente_beneficio/components/tipo-motivos-select';

const CandidatosPage = () => {
    const { t_periodo, jobs } = usePage<SharedData>().props;
    const [sapCodPeriodo, setSapCodPeriodo] = useState<string>();
    const [filters, setFilters] = useState({
        cod_beca: '',
        cod_esc: '',
        cod_tipmot: '',
        cod_descmot: '',
    });

    const [runningJob, setRunningJob] = useState<boolean>(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setRunningJob(jobs.some((job) => job.payload.displayName.includes('FilterCandidato')));
            router.reload({ only: ['jobs'] });
        }, 5 * 1000); // 5s
        return () => clearInterval(interval);
    }, [jobs]);

    const handleExport = async () => {
        toast.promise(
            async () => {
                const response = await axios.post<Blob>(
                    route('api.candidatos.export'),
                    {
                        codper: sapCodPeriodo,
                    },
                    {
                        responseType: 'blob',
                    },
                );
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', 'candidatos.xlsx');
                document.body.appendChild(link);
                link.click();
            },
            {
                loading: 'Exportando...',
                success: 'Exportado correctamente',
                error: 'Error al exportar',
            },
        );
    };

    return (
        <AppLayout>
            <Head title="Candidatos" />
            <div className="grid grid-cols-1 gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Candidatos</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div id="filters" className="flex flex-wrap gap-2">
                            <div className="flex flex-col gap-2">
                                <TabsSelectPeriodo
                                    localStorageKey="candidatos_periodo"
                                    periodos={t_periodo}
                                    onValueChange={(value) => setSapCodPeriodo(value)}
                                />
                            </div>
                            <CodEscFilter
                                onValueChange={(value) => setFilters((prev) => ({ ...prev, cod_esc: value === 'all' ? '' : value }))}
                                value={filters.cod_esc}
                            />
                            <CodBecaFilter
                                onValueChange={(value) => setFilters((prev) => ({ ...prev, cod_beca: value === 'all' ? '' : value }))}
                                value={filters.cod_beca}
                            />
                            <div className="lg:w-52">
                                <TipoMotivosSelect
                                    onValueChange={(value) => {
                                        setFilters((prev) => ({ ...prev, cod_tipmot: value === 'all' ? '' : value, cod_descmot: '' }));
                                    }}
                                    value={filters.cod_tipmot}
                                />
                            </div>
                            <div className="lg:w-52">
                                <MotivosSelect
                                    onValueChange={(value) => {
                                        setFilters((prev) => ({ ...prev, cod_descmot: value === 'all' ? '' : value }));
                                    }}
                                    value={filters.cod_descmot}
                                    cod_tipmot={filters.cod_tipmot}
                                />
                            </div>
                        </div>
                        <Field orientation="horizontal">
                            <Button disabled={!sapCodPeriodo} asChild>
                                <Link href={route('candidatos.import', { sap_codperiodo: sapCodPeriodo })}>Importar</Link>
                            </Button>
                            <Button asChild variant="outline" onClick={handleExport}>
                                <button>Exportar</button>
                            </Button>
                        </Field>
                    </CardContent>
                </Card>
                {sapCodPeriodo && <CandidatosDataTableSection sapCodPeriodo={sapCodPeriodo} filters={filters} importRunning={runningJob} />}
            </div>
        </AppLayout>
    );
};

export default CandidatosPage;
