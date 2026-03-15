import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SharedData } from '@/types';
import arrayUniqueByKey from '@/utils/arrayUniqueByKey';
import { usePage } from '@inertiajs/react';

type Props = {
    onValueChange: (value: string) => void;
    value: string;
    cod_tipmot: string;
};
export default function MotivosSelect({ onValueChange, value, cod_tipmot }: Props) {
    const { t_beneficio_motivo: tipoMotivos } = usePage<SharedData>().props;
    const filteredMotivos = tipoMotivos.filter((motivo) => motivo.cod_tipmot === cod_tipmot);
    const motivos = arrayUniqueByKey(filteredMotivos, 'cod_descmot');

    return (
        <Select onValueChange={onValueChange} value={value} disabled={!cod_tipmot}>
            <SelectTrigger>
                <SelectValue placeholder="Filtrar por motivo" />
            </SelectTrigger>
            <SelectContent className="max-h-[40vh]">
                <SelectItem value="all" className="uppercase">
                    Todos los motivos
                </SelectItem>
                {motivos.map(({ cod_descmot, desc_motivo }) => (
                    <SelectItem key={cod_descmot} value={cod_descmot}>
                        {desc_motivo}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
