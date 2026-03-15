import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import axios from 'axios';
import { useRef } from 'react';
import toast from 'react-hot-toast';

type Props = {
    sapCodPeriodo: string;
};
const ExportBeneficiosSection: React.FC<Props> = ({ sapCodPeriodo }) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (buttonRef.current) {
            buttonRef.current.disabled = true;
        }
        const formData = new FormData(e.currentTarget);

        toast.promise(
            axios
                .post(route('api.mcliente_beneficio.export'), formData, {
                    responseType: 'blob',
                })
                .then((response) => {
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', `${sapCodPeriodo}-beneficios.xlsx`);
                    document.body.appendChild(link);
                    link.click();
                })
                .finally(() => {
                    if (buttonRef.current) {
                        buttonRef.current.disabled = false;
                    }
                }),
            {
                loading: 'Exportando beneficios...',
                success: 'Beneficios exportados correctamente',
                error: 'Error al exportar beneficios',
            },
        );
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Exportar Beneficios</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit}>
                    <input type="hidden" name="sap_codperiodo" defaultValue={sapCodPeriodo} />
                    <Button type="submit" variant="default" ref={buttonRef}>
                        Exportar Excel
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};

export default ExportBeneficiosSection;
