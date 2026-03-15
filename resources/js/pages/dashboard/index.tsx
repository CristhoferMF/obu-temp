import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import usePeriodo from '@/hooks/use-periodo';
import AppLayout from '@/layouts/app-layout';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import DashboardGrid from './partials/grid';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
];

export default function Dashboard() {
    const { t_periodo } = usePage<SharedData>().props;
    const { sapCodPeriodo, setSapCodPeriodo } = usePeriodo('periodo-dashboard');

    const groupedPeriodos = Object.groupBy(t_periodo, (periodo) => periodo.codper.split('-')[0]);
    const mappedPeriodos = Object.entries(groupedPeriodos)
        .map(([key, value]) => ({
            key,
            children: value ?? [],
        }))
        .sort((a, b) => b.key.localeCompare(a.key));

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-wrap gap-2">
                <Tabs defaultValue={sapCodPeriodo} key={`tab-${sapCodPeriodo}`}>
                    <TabsList>
                        {t_periodo.slice(0, 2).map(({ codper }) => (
                            <TabsTrigger className="px-4" onClick={() => setSapCodPeriodo(codper)} key={codper} value={codper}>
                                {codper}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
                <div className="lg:w-48">
                    <Select value={sapCodPeriodo} onValueChange={setSapCodPeriodo}>
                        <SelectTrigger>
                            <SelectValue placeholder="Seleccione periodo" />
                        </SelectTrigger>
                        <SelectContent className="max-h-[25vh]">
                            {mappedPeriodos.map((periodo) => (
                                <SelectGroup key={periodo.key}>
                                    <SelectLabel>{periodo.key}</SelectLabel>
                                    {periodo.children.map((periodo) => (
                                        <SelectItem key={periodo.codper} value={periodo.codper}>
                                            {periodo.codper}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            {sapCodPeriodo && <DashboardGrid sapCodPeriodo={sapCodPeriodo} />}
        </AppLayout>
    );
}
