import { MCliente } from '@/types';
import axios from 'axios';
import ComboBox from '../combobox';
type Props = {
    selected?: MCliente;
    onChange: (cliente: MCliente) => void;
};
export default function ComboBoxMCliente({ selected, onChange }: Props) {
    const getMClientes = async (search: string, offset: number, size: number) => {
        const response = await axios.get(route('api.m_cliente.search'), {
            params: {
                search: search || 'A',
                offset,
                size,
            },
        });
        return response.data;
    };

    return (
        <ComboBox<MCliente>
            title="Alumno"
            valueKey="nummat"
            value={selected}
            searchFn={getMClientes}
            renderText={(cliente) => cliente.alumno}
            renderOption={(cliente) => (
                <span className="flex flex-col gap-1">
                    <span>{cliente.alumno}</span>
                    <span className="text-xs text-muted-foreground">DNI o CE: {cliente.dni || cliente.ce || 'N/A'}</span>
                    <span className="text-xs text-muted-foreground">Email: {cliente.mail_inst || 'N/A'}</span>
                </span>
            )}
            onChange={onChange}
        />
    );
}
