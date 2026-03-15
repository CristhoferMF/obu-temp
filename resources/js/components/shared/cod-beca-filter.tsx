import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';

type Props = {
    onValueChange: (value: string) => void;
    value: string;
};
export default function CodBecaFilter({ onValueChange, value }: Props) {
    const { t_beneficio_beca: becas } = usePage<SharedData>().props;

    return (
        <div className="lg:w-40">
            <Select onValueChange={onValueChange} value={value}>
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
    );
}
