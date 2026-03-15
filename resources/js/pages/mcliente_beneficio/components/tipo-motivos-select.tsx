import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SharedData } from '@/types';
import arrayUniqueByKey from '@/utils/arrayUniqueByKey';
import { usePage } from '@inertiajs/react';

type Props = {
    onValueChange: (value: string) => void;
    value: string;
};
export default function TipoMotivosSelect({ onValueChange, value }: Props) {
    const { t_beneficio_motivo: motivos } = usePage<SharedData>().props;
    const tipoMotivos = arrayUniqueByKey(motivos, 'cod_tipmot');

    return (
        <Select onValueChange={onValueChange} value={value}>
            <SelectTrigger>
                <SelectValue placeholder="Filtrar por tipo de motivo" />
            </SelectTrigger>
            <SelectContent className="max-h-[40vh]">
                <SelectItem value="all" className="uppercase">
                    Todos los tipos de motivos
                </SelectItem>
                {tipoMotivos.map(({ cod_tipmot, tipo_motivo }) => (
                    <SelectItem key={cod_tipmot} value={cod_tipmot}>
                        {tipo_motivo}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
