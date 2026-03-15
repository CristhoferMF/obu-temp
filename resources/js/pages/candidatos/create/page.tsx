import ComboBoxMCliente from '@/components/shared/combobox-mcliente';
import TabsSelectPeriodo from '@/components/shared/tabs-select-periodo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { z } from '@/lib/zod';
import { MCliente, SharedData, TBeneficioMotivo, TipoSolicitudArray } from '@/types';
import arrayUniqueByKey from '@/utils/arrayUniqueByKey';
import { zodResolver } from '@hookform/resolvers/zod';
import { Head, usePage } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const formSchema = z.object({
    nummat: z.string(),
    codper: z.string(),
    codalu: z.string(),
    alumno: z.string(),
    cod_esc: z.string().length(2),
    cod_beca: z.string().length(4),
    cod_motivo: z.string().length(4),
});

type Instance = {
    tipo_motivo: {
        cod_tipmot: TBeneficioMotivo['cod_tipmot'];
        tipo_motivo: TBeneficioMotivo['tipo_motivo'];
    };
    instances: TipoSolicitudArray<{
        tBeneficioMotivo: TBeneficioMotivo;
    }>[];
};
type Props = {
    instances: Instance[];
};
export default function Page({ instances }: Props) {
    const { t_periodo, t_beneficio_beca, t_escuela } = usePage<SharedData>().props;

    const [mCliente, setMCliente] = useState<MCliente>();
    const [codTipmot, setCodTipmot] = useState<string>('');
    const [codMotivo, setCodMotivo] = useState<string>('');
    const [codBeca, setCodBeca] = useState<string>('');

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
    });
    const onChangeMCliente = (cliente: MCliente) => {
        form.setValue('alumno', cliente.alumno);
        form.setValue('nummat', cliente.nummat);
        form.setValue('codalu', cliente.codalu);
        form.setValue('cod_esc', cliente.cod_esc);
        setMCliente(cliente);
    };

    const allInstances = instances.find((instance) => instance.tipo_motivo.cod_tipmot == codTipmot)?.instances;
    const uniqueMotivos = arrayUniqueByKey(allInstances ?? [], 'codMotivo');

    const becas = arrayUniqueByKey(allInstances?.filter((motivo) => motivo.codMotivo == codMotivo) ?? [], 'codBeca')
        .map(({ codBeca }) => t_beneficio_beca.find((beca) => beca.cod_beca == codBeca))
        .filter((beca) => !!beca);

    useEffect(() => {
        if (becas.length === 1) {
            setCodBeca(becas[0].cod_beca);
        }
    }, [becas]);

    useEffect(() => {
        form.setValue('cod_beca', codBeca);
    }, [form, codBeca]);

    useEffect(() => {
        form.setValue('cod_motivo', codMotivo);
    }, [form, codMotivo]);

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        await toast.promise(axios.post(route('api.candidatos.store'), data), {
            loading: 'Cargando...',
            success: 'Candidato creado exitosamente',
            error: (err) => {
                console.log(err);
                return err.response?.data?.message ?? 'Error al crear candidato';
            },
        });
        handleClear();
    };

    const handleClear = () => {
        form.reset(
            Object.keys(form.getValues()).reduce(
                (acc, key) => {
                    acc[key] = '';
                    return acc;
                },
                {} as z.infer<typeof formSchema>,
            ),
        );

        const codPer = form.getValues('codper');
        form.setValue('codper', codPer);

        setCodBeca('');
        setCodMotivo('');
        setCodTipmot('');
        setMCliente(undefined);
    };

    return (
        <AppLayout>
            <Head title="Crear candidato" />
            <div>
                <Card className="mx-auto max-w-xl">
                    <CardHeader>
                        <CardTitle>Crear nuevo candidato</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={form.handleSubmit(onSubmit)}>
                            <FieldGroup>
                                <FieldSet>
                                    <FieldGroup>
                                        <Field>
                                            <FieldLabel>Seleccionar Periodo:</FieldLabel>
                                            <TabsSelectPeriodo
                                                periodos={t_periodo}
                                                localStorageKey="candidato-create-periodo"
                                                onValueChange={(codper) => {
                                                    form.setValue('codper', codper ?? '');
                                                }}
                                            />
                                        </Field>
                                        <Field>
                                            <FieldLabel>Buscar alumno:</FieldLabel>
                                            <ComboBoxMCliente selected={mCliente} onChange={onChangeMCliente} />
                                        </Field>
                                    </FieldGroup>
                                </FieldSet>

                                <FieldSet>
                                    <FieldLegend>Información del candidato</FieldLegend>
                                    <FieldGroup className="grid grid-cols-2 gap-x-2 gap-y-4">
                                        <Controller
                                            control={form.control}
                                            name="codper"
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor={field.name}>Periodo</FieldLabel>
                                                    <Input {...field} id={field.name} aria-invalid={fieldState.invalid} disabled />
                                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            control={form.control}
                                            name="alumno"
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor={field.name}>Alumno</FieldLabel>
                                                    <Input
                                                        placeholder="Escribir aquí"
                                                        {...field}
                                                        id={field.name}
                                                        aria-invalid={fieldState.invalid}
                                                        disabled
                                                    />
                                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            control={form.control}
                                            name="nummat"
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor={field.name}>Número de matrícula</FieldLabel>
                                                    <Input
                                                        placeholder="Escribir aquí"
                                                        {...field}
                                                        id={field.name}
                                                        aria-invalid={fieldState.invalid}
                                                        disabled
                                                    />
                                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            control={form.control}
                                            name="codalu"
                                            render={({ field, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor={field.name}>Código de Alumno</FieldLabel>
                                                    <Input
                                                        placeholder="Escribir aquí"
                                                        {...field}
                                                        id={field.name}
                                                        aria-invalid={fieldState.invalid}
                                                        disabled
                                                    />
                                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                </Field>
                                            )}
                                        />
                                        <Controller
                                            control={form.control}
                                            name="cod_esc"
                                            render={({ field: { value, ...field }, fieldState }) => (
                                                <Field data-invalid={fieldState.invalid}>
                                                    <FieldLabel htmlFor={field.name}>Escuela</FieldLabel>
                                                    <Input
                                                        {...field}
                                                        placeholder="Escribir aquí"
                                                        aria-invalid={fieldState.invalid}
                                                        value={value && t_escuela.find((escuela) => escuela.codigo == value)?.desc_esc}
                                                        disabled
                                                    />
                                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                </Field>
                                            )}
                                        />
                                    </FieldGroup>
                                </FieldSet>
                                <FieldSeparator />
                                <FieldSet>
                                    <FieldGroup className="grid grid-cols-1 gap-2">
                                        <Field>
                                            <Select
                                                onValueChange={(value) => {
                                                    setCodTipmot(value);
                                                    setCodMotivo('');
                                                    setCodBeca('');
                                                }}
                                                value={codTipmot}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Filtrar por tipo de motivo" />
                                                </SelectTrigger>
                                                <SelectContent className="max-h-[40vh]">
                                                    {instances.map(({ tipo_motivo }) => (
                                                        <SelectItem key={tipo_motivo.cod_tipmot} value={tipo_motivo.cod_tipmot}>
                                                            {tipo_motivo.tipo_motivo}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {form.formState.errors.cod_motivo && <FieldError errors={[form.formState.errors.cod_motivo]} />}
                                        </Field>
                                        <Field>
                                            <Select
                                                onValueChange={(value) => {
                                                    setCodMotivo(value);
                                                    setCodBeca('');
                                                }}
                                                value={codMotivo}
                                                disabled={!codTipmot}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Seleccionar motivo" />
                                                </SelectTrigger>
                                                <SelectContent className="max-h-[40vh]">
                                                    {uniqueMotivos.map(({ tBeneficioMotivo: { cod_motivo, desc_motivo }, className }) => (
                                                        <SelectItem key={className} value={cod_motivo}>
                                                            {desc_motivo}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {form.formState.errors.cod_motivo && <FieldError errors={[form.formState.errors.cod_motivo]} />}
                                        </Field>
                                        <Field>
                                            <Select
                                                onValueChange={(value) => {
                                                    setCodBeca(value);
                                                }}
                                                value={codBeca}
                                                disabled={!codMotivo || !codTipmot}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Seleccionar beca" />
                                                </SelectTrigger>
                                                <SelectContent className="max-h-[40vh]">
                                                    {becas.map(({ cod_beca, desc_beca }) => (
                                                        <SelectItem key={cod_beca} value={cod_beca}>
                                                            {desc_beca}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {form.formState.errors.cod_beca && <FieldError errors={[form.formState.errors.cod_beca]} />}
                                        </Field>
                                    </FieldGroup>
                                </FieldSet>
                                <FieldSet>
                                    <Field orientation="horizontal">
                                        <Button type="button" variant="ghost" onClick={handleClear}>
                                            Limpiar
                                        </Button>
                                        <Button type="submit">Guardar</Button>
                                    </Field>
                                </FieldSet>
                            </FieldGroup>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
