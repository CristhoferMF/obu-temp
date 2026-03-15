import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

type Props = {
    onValueChange: (value: string) => void;
    value: string;
};
export default function CodEscFilter({ onValueChange, value }: Props) {
    const { t_escuela: escuelas } = usePage<SharedData>().props;
    return (
        <div className="lg:w-52">
            <Select onValueChange={onValueChange} value={value}>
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
    );
}
