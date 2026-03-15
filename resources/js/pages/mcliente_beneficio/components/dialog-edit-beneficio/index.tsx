import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import axios from 'axios';
import { useRef } from 'react';
import toast from 'react-hot-toast';
import { BeneficioRow, RELOAD_M_CLIENTE_BENEFICIO_DATATABLE_EVENT } from '../datatable';

type Props = {
    showDialog: boolean;
    beneficio?: BeneficioRow;
    setShowDialog: (showDialog: boolean) => void;
};
export default function DialogEditBeneficio({ showDialog, setShowDialog, beneficio }: Props) {
    const { t_beneficio_beca, t_beneficio_motivo } = usePage<SharedData>().props;
    const button = useRef<HTMLButtonElement>(null);

    if (!beneficio) return null;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const formDataJson = Object.fromEntries(formData.entries());

        if (button.current) button.current.disabled = true;
        toast
            .promise(
                axios.post(route('api.mcliente_beneficio.update', beneficio.id), {
                    ...formDataJson,
                    _method: 'PUT',
                }),
                {
                    loading: 'Actualizando beneficio...',
                    success: 'Beneficio actualizado correctamente',
                    error: (error) => {
                        console.log(error);
                        return error.response.data.message || error.message || 'Error al actualizar beneficio';
                    },
                },
            )
            .then(() => {
                window.dispatchEvent(new CustomEvent(RELOAD_M_CLIENTE_BENEFICIO_DATATABLE_EVENT));
                setShowDialog(false);
            })
            .finally(() => {
                if (button.current) button.current.disabled = false;
            });
    };

    return (
        <Dialog open={showDialog} onOpenChange={setShowDialog}>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>Editar Beneficio</DialogTitle>
                        <DialogDescription>{beneficio.alumno}</DialogDescription>
                    </DialogHeader>
                    <FieldGroup className="py-6">
                        <Field>
                            <FieldLabel htmlFor="cod_beca">Beneficio</FieldLabel>
                            <Select defaultValue={beneficio.cod_beca} name="cod_beca" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccione un beneficio" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Tipo de beneficio</SelectLabel>
                                        {t_beneficio_beca.map((beneficio) => (
                                            <SelectItem key={beneficio.cod_beca} value={beneficio.cod_beca}>
                                                {beneficio.desc_beca}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="cod_motivo">Motivo</FieldLabel>
                            <Select defaultValue={beneficio.cod_motivo} name="cod_motivo" required>
                                <SelectTrigger>
                                    <SelectValue placeholder="Seleccione un motivo" />
                                </SelectTrigger>
                                <SelectContent className="max-h-[400px]">
                                    <SelectGroup>
                                        <SelectLabel>Motivos Especificos</SelectLabel>
                                        {t_beneficio_motivo.map((motivo) => (
                                            <SelectItem key={motivo.cod_motivo} value={motivo.cod_motivo}>
                                                {motivo.tipo_motivo} - {motivo.desc_motivo}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </Field>
                    </FieldGroup>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline" type="button">
                                Cancelar
                            </Button>
                        </DialogClose>
                        <Button type="submit">Guardar</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
