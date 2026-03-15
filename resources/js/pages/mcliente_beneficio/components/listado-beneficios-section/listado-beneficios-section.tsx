import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DT from '@/lib/datatable';
import MClienteBeneficioDataTable from '@/pages/mcliente_beneficio/components/datatable';
import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import DataTable, { DataTableRef } from 'datatables.net-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import MotivosSelect from '../motivos-select';
import TipoMotivosSelect from '../tipo-motivos-select';

// eslint-disable-next-line
DataTable.use(DT);

export type ListadoBeneficiosFilters = {
    cod_esc: string;
    cod_escala: string;
    cod_beca: string;
    cod_tipmot: string;
    cod_descmot: string;
    cod_sede: string;
    only_with_beneficio: boolean;
    codper: string | undefined;
};

type Props = {
    sapCodPeriodo: string;
    setSapCodPeriodo: (sapCodPeriodo: string) => void;
};
export default function ListadoBeneficiosSection({ sapCodPeriodo, setSapCodPeriodo }: Props) {
    const { t_escuela: escuelas, t_beneficio_beca: becas, t_beneficio_escala: escalas, t_periodo, t_sede } = usePage<SharedData>().props;

    const [filters, setFilters] = useState<ListadoBeneficiosFilters>({
        cod_esc: '',
        cod_escala: '',
        cod_beca: '',
        cod_tipmot: '',
        cod_descmot: '',
        cod_sede: '',
        only_with_beneficio: true,
        codper: sapCodPeriodo,
    });

    const tableRef = useRef<DataTableRef>(null);

    const setFilter = useCallback(
        (key: keyof ListadoBeneficiosFilters, value: string) => {
            if (filters[key] === value) {
                return;
            }
            setFilters({
                ...filters,
                [key]: value,
            });
        },
        [filters, setFilters],
    );

    useEffect(() => {
        if (!sapCodPeriodo) {
            return;
        }
        setFilter('codper', sapCodPeriodo);
    }, [sapCodPeriodo, setFilter]);

    // eslint-disable-next-line
    const handleData = (d: any) => {
        d['filters'] = {
            ...filters,
        };
    };

    useEffect(() => {
        const dt = tableRef.current?.dt();
        if (!dt) {
            return;
        }
        // eslint-disable-next-line
        const settings = dt.settings()[0] as any;
        settings.ajax.data = handleData;
        dt.ajax.reload(undefined, true);
    }, [handleData]);

    const groupedPeriodos = Object.groupBy(t_periodo, (periodo) => periodo.codper.split('-')[0]);
    const mappedPeriodos = Object.entries(groupedPeriodos)
        .map(([key, value]) => ({
            key,
            children: value ?? [],
        }))
        .sort((a, b) => b.key.localeCompare(a.key));

    return (
        <Card>
            <CardHeader>
                <CardTitle>Listado de Beneficios</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col flex-wrap gap-x-2 gap-y-4 lg:flex-row">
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
                    <div className="lg:w-36">
                        <Select
                            onValueChange={(value) => {
                                if (value === 'all') {
                                    setFilter('cod_sede', '');
                                    return;
                                }
                                setFilter('cod_sede', value);
                            }}
                            value={filters.cod_sede}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filtrar por sede" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[40vh]">
                                <SelectItem value="all">TODAS LAS SEDES</SelectItem>
                                {t_sede.map((sede) => (
                                    <SelectItem key={sede.cod_sede} value={sede.cod_sede}>
                                        {sede.desc_sede}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="lg:w-52">
                        <Select
                            onValueChange={(value) => {
                                if (value === 'all') {
                                    setFilter('cod_esc', '');
                                    return;
                                }
                                setFilter('cod_esc', value);
                            }}
                            value={filters.cod_esc}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filtrar por escuela" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[25vh]">
                                <SelectItem value="all">TODAS LAS ESCUELAS</SelectItem>
                                {escuelas.map((escuela) => (
                                    <SelectItem key={escuela.codigo} value={escuela.codigo}>
                                        {escuela.desc_esc}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="lg:w-40">
                        <Select
                            onValueChange={(value) => {
                                if (value === 'all') {
                                    setFilter('cod_beca', '');
                                    return;
                                }
                                setFilter('cod_beca', value);
                            }}
                            value={filters.cod_beca}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filtrar por beca" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[40vh]">
                                <SelectItem value="all">TODAS LAS BECAS</SelectItem>
                                {becas.map((beca) => (
                                    <SelectItem key={beca.cod_beca} value={beca.cod_beca}>
                                        {beca.desc_beca}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="lg:w-40">
                        <Select
                            onValueChange={(value) => {
                                if (value === 'all') {
                                    setFilter('cod_escala', '');
                                    return;
                                }
                                setFilter('cod_escala', value);
                            }}
                            value={filters.cod_escala}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Filtrar por escala" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[40vh]">
                                <SelectItem value="all">TODAS LAS ESCALAS</SelectItem>
                                {escalas.map((escala) => (
                                    <SelectItem key={escala.cod_escala} value={escala.cod_escala}>
                                        {escala.desc_escala}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="lg:w-52">
                        <TipoMotivosSelect
                            onValueChange={(value) => {
                                if (value === 'all') {
                                    setFilters({
                                        ...filters,
                                        cod_tipmot: '',
                                        cod_descmot: '',
                                    });
                                    return;
                                }
                                setFilters({
                                    ...filters,
                                    cod_tipmot: value,
                                    cod_descmot: '',
                                });
                            }}
                            value={filters.cod_tipmot}
                        />
                    </div>
                    <div className="lg:w-52">
                        <MotivosSelect
                            onValueChange={(value) => {
                                if (value === 'all') {
                                    setFilter('cod_descmot', '');
                                    return;
                                }
                                setFilter('cod_descmot', value);
                            }}
                            value={filters.cod_descmot}
                            cod_tipmot={filters.cod_tipmot}
                        />
                    </div>

                    <div className="flex items-center space-x-2">
                        <Switch
                            id="only_with_beneficio"
                            onCheckedChange={(value) => setFilters({ ...filters, only_with_beneficio: value })}
                            checked={filters.only_with_beneficio}
                        />
                        <Label htmlFor="only_with_beneficio" className="font-normal text-foreground">
                            Mostrar solo beneficiarios con beca
                        </Label>
                    </div>
                </div>
                <div className="mt-5 text-sm">{filters.codper && <MClienteBeneficioDataTable tableRef={tableRef} handleData={handleData} />}</div>
            </CardContent>
        </Card>
    );
}
