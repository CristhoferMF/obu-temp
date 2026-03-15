import CompleteCardComplemento from '@/components/modules/ficha_ingresantes/complete-cards/complemento';
import CompleteCardParientes from '@/components/modules/ficha_ingresantes/complete-cards/parientes';
import CompletedMessage from '@/components/modules/ficha_ingresantes/completed_message';
import { schema } from '@/components/modules/ficha_ingresantes/schema';
import UbigeoSelector from '@/components/ubigeo-selector';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppHeaderGuestLayout from '@/layouts/app/app-header-guest-layout';
import { cn } from '@/lib/utils';
import { MCliente } from '@/types';
import { FichaIngresante } from '@/types/ficha_ingresantes';
import estadosCiviles from '@/utils/estados_civiles.json';
import tipoInstitucion from '@/utils/tipo_institucion.json';
import { zodResolver } from '@hookform/resolvers/zod';
import { Head, router } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import z from 'zod';

type Props = {
    fichaIngresante: FichaIngresante & {
        m_cliente: MCliente;
    };
};
export default function Page({ fichaIngresante }: Props) {
    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            cod_est_civ: fichaIngresante.m_cliente.cod_est_civ,
            sexo: fichaIngresante.m_cliente.sexo as 'M' | 'F',
            cel: fichaIngresante.m_cliente.cel,
            tel: fichaIngresante.m_cliente.tel1,
            mail_pers: fichaIngresante.m_cliente.mail_pers,
            ubigeo_dom: fichaIngresante.m_cliente.ubigeo,
            has_trabajo: false,
            is_alt_ubigeo: false,
            if_aporta_pension: false,
            if_discapacidad: false,
            if_enfermedad: false,
            if_hermanos: false,
        },
    });

    const [isCompleted, setIsCompleted] = useState(!!fichaIngresante.completed_at);

    useEffect(() => {
        setIsCompleted(!!fichaIngresante.completed_at);
    }, [fichaIngresante.completed_at]);

    useEffect(() => {
        form.setValue('parientes', [
            {
                id: crypto.randomUUID(), //random string
                ap: '',
                am: '',
                nombres: '',
                fec_nac: new Date(),
                tipo_parentesco: '',
                cod_est_civ: '',
                celular: '',
                is_paga_pension: false,
            },
        ]);
        // eslint-disable-next-line
    }, []);

    useEffect(() => {
        const isAltUbigeo = form.watch('is_alt_ubigeo');
        if (!isAltUbigeo) {
            form.setValue('ubigeo_alt', '');
            form.setValue('dir_alt', '');
        }
        const hasTrabajo = form.watch('has_trabajo');
        if (!hasTrabajo) {
            form.setValue('dir_trabajo', '');
        }
    }, [form]);

    const onSubmit = async ({ parientes, ...data }: z.infer<typeof schema>) => {
        toast
            .promise(
                axios.post(route('ficha-ingresantes.complete_and_save', fichaIngresante.id), {
                    ficha_alumno: { ...data },
                    parientes,
                }),
                {
                    loading: 'Guardando...',
                    success: 'Guardado exitosamente',
                    error: (error) => {
                        console.log(error);
                        return error.response.data?.message ?? 'Error al guardar';
                    },
                },
            )
            .then(() => {
                setIsCompleted(true);
                router.reload({
                    only: ['fichaIngresante'],
                });
            });
    };

    if (isCompleted) {
        return (
            <AppHeaderGuestLayout>
                <CompletedMessage />
            </AppHeaderGuestLayout>
        );
    }

    return (
        <AppHeaderGuestLayout>
            <Head>
                <title>{fichaIngresante.m_cliente.alumno}</title>
            </Head>
            <div className="mx-auto mt-6 w-full max-w-2xl px-4">
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Información Personal</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                                <Field>
                                    <FieldLabel htmlFor="ap">Apellido Paterno</FieldLabel>
                                    <Input defaultValue={fichaIngresante.m_cliente.ap} id="ap" disabled />
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="am">Apellido Materno</FieldLabel>
                                    <Input defaultValue={fichaIngresante.m_cliente.am} id="am" disabled />
                                </Field>
                                <div className="col-span-full grid grid-cols-3 gap-4">
                                    <Field>
                                        <FieldLabel htmlFor="nom1">Nombre 1</FieldLabel>
                                        <Input defaultValue={fichaIngresante.m_cliente.nom1} id="nom1" disabled />
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="nom2">Nombre 2</FieldLabel>
                                        <Input defaultValue={fichaIngresante.m_cliente.nom2} id="nom2" disabled />
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="nom3">Nombre 3</FieldLabel>
                                        <Input defaultValue={fichaIngresante.m_cliente.nom3} id="nom3" disabled />
                                    </Field>
                                </div>
                                <Controller
                                    control={form.control}
                                    name="cod_est_civ"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="cod_est_civ">Estado Civil</FieldLabel>
                                            <Select value={field.value} onValueChange={field.onChange}>
                                                <SelectTrigger aria-invalid={fieldState.invalid}>
                                                    <SelectValue placeholder="Seleccione un estado civil" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {estadosCiviles.map((estado) => (
                                                        <SelectItem key={estado.value} value={estado.value}>
                                                            {estado.label}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Controller
                                    control={form.control}
                                    name="sexo"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="sexo">Sexo</FieldLabel>
                                            <Select value={field.value} onValueChange={field.onChange}>
                                                <SelectTrigger aria-invalid={fieldState.invalid}>
                                                    <SelectValue placeholder="Seleccione un sexo" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="M">MASCULINO</SelectItem>
                                                    <SelectItem value="F">FEMENINO</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Controller
                                    control={form.control}
                                    name="cel"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="cel">Celular</FieldLabel>
                                            <Input aria-invalid={fieldState.invalid} id="cel" {...field} />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Controller
                                    control={form.control}
                                    name="tel"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="tel">Teléfono</FieldLabel>
                                            <Input aria-invalid={fieldState.invalid} id="tel" {...field} />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Field>
                                    <FieldLabel htmlFor="mail_inst">Correo Institucional</FieldLabel>
                                    <Input defaultValue={fichaIngresante.m_cliente.mail_inst} id="mail_inst" disabled />
                                </Field>
                                <Controller
                                    control={form.control}
                                    name="mail_pers"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="mail_pers">Correo Personal</FieldLabel>
                                            <Input aria-invalid={fieldState.invalid} id="mail_pers" {...field} />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Información Domicilio</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Controller
                                control={form.control}
                                name="ubigeo_dom"
                                render={({ field: { onChange, ...field }, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="ubigeo_dom">Ubigeo</FieldLabel>
                                        <UbigeoSelector id="ubigeo_dom" {...field} onValueChange={onChange} />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                            <Controller
                                control={form.control}
                                name="dir_dom"
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="dir_dom">Dirección</FieldLabel>
                                        <Input aria-invalid={fieldState.invalid} id="dir_dom" {...field} />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                            <Controller
                                control={form.control}
                                name="is_alt_ubigeo"
                                render={({ field }) => (
                                    <Field orientation="horizontal">
                                        <Checkbox
                                            id="different-province"
                                            name="different-province"
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                        <FieldLabel htmlFor="different-province">¿Proviene de una provincia diferente a la actual?</FieldLabel>
                                    </Field>
                                )}
                            />
                            <div
                                className={cn({
                                    hidden: !form.watch('is_alt_ubigeo'),
                                })}
                            >
                                <Controller
                                    control={form.control}
                                    name="ubigeo_alt"
                                    render={({ field: { onChange, ...field }, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid} className="mb-6">
                                            <FieldLabel htmlFor="ubigeo_alt">Ubigeo</FieldLabel>
                                            <UbigeoSelector id="ubigeo_alt" {...field} onValueChange={onChange} aria-invalid={fieldState.invalid} />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                                <Controller
                                    control={form.control}
                                    name="dir_alt"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="dir_alt">Dirección</FieldLabel>
                                            <Input aria-invalid={fieldState.invalid} id="dir_alt" {...field} />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Información Adicional</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <Controller
                                control={form.control}
                                name="inst_proc"
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="inst_proc">Institución Educativa de Procedencia</FieldLabel>
                                        <Input aria-invalid={fieldState.invalid} id="inst_proc" {...field} />
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                            <Controller
                                control={form.control}
                                name="cod_inst_proc"
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor="cod_inst_proc">Tipo de Institución Educativa</FieldLabel>
                                        <Select value={field.value} onValueChange={field.onChange}>
                                            <SelectTrigger aria-invalid={fieldState.invalid}>
                                                <SelectValue placeholder="Seleccione una opción" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {tipoInstitucion.map((tipo) => (
                                                    <SelectItem key={tipo.value} value={tipo.value}>
                                                        {tipo.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />
                            <Controller
                                control={form.control}
                                name="has_trabajo"
                                render={({ field: { value, onChange, ...field } }) => (
                                    <Field orientation="horizontal">
                                        <Checkbox id="has-trabajo" checked={value} onCheckedChange={onChange} {...field} />
                                        <FieldLabel htmlFor="has-trabajo">¿Actualmente cuenta con un trabajo?</FieldLabel>
                                    </Field>
                                )}
                            />
                            <div
                                className={cn({
                                    hidden: !form.watch('has_trabajo'),
                                })}
                            >
                                <Controller
                                    control={form.control}
                                    name="dir_trabajo"
                                    render={({ field, fieldState }) => (
                                        <Field data-invalid={fieldState.invalid}>
                                            <FieldLabel htmlFor="dir_trabajo">Dirección de centro de trabajo</FieldLabel>
                                            <Input aria-invalid={fieldState.invalid} id="dir_trabajo" {...field} />
                                            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                        </Field>
                                    )}
                                />
                            </div>
                            <Controller
                                control={form.control}
                                name="if_aporta_pension"
                                render={({ field }) => (
                                    <Field orientation="horizontal">
                                        <Checkbox id="aporta-pension" name="aporta-pension" checked={field.value} onCheckedChange={field.onChange} />
                                        <FieldLabel htmlFor="aporta-pension">Marque si el alumno se hace cargo de los pagos de la pensión</FieldLabel>
                                    </Field>
                                )}
                            />
                        </CardContent>
                    </Card>
                    <CompleteCardParientes form={form} />
                    <CompleteCardComplemento form={form} />
                    <div className="flex justify-center pb-6">
                        <Button type="submit" disabled={form.formState.isSubmitting}>
                            Guardar Información
                        </Button>
                    </div>
                </form>
            </div>
        </AppHeaderGuestLayout>
    );
}
