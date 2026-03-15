import usePeriodo from '@/hooks/use-periodo';
import { TPeriodo } from '@/types';
import { useEffect } from 'react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

type Props = {
    periodos: TPeriodo[];
    localStorageKey?: string;
    onValueChange?: (value: string | undefined) => void;
};
export default function TabsSelectPeriodo({ periodos, localStorageKey, onValueChange }: Props) {
    const { sapCodPeriodo, setSapCodPeriodo } = usePeriodo(localStorageKey);

    const groupedPeriodos = Object.groupBy(periodos, (periodo) => periodo.codper.split('-')[0]);
    const mappedPeriodos = Object.entries(groupedPeriodos)
        .map(([key, value]) => ({
            key,
            children: value ?? [],
        }))
        .sort((a, b) => b.key.localeCompare(a.key));

    useEffect(() => {
        if (onValueChange) {
            onValueChange(sapCodPeriodo);
        }
    }, [sapCodPeriodo, onValueChange]);

    return (
        <div className="grid max-w-sm grid-cols-2 gap-2">
            <Tabs defaultValue={sapCodPeriodo} key={`tab-${sapCodPeriodo}`}>
                <TabsList className="w-full">
                    {periodos.slice(0, 2).map(({ codper }) => (
                        <TabsTrigger className="px-4" onClick={() => setSapCodPeriodo(codper)} key={codper} value={codper}>
                            {codper}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>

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
    );
}
