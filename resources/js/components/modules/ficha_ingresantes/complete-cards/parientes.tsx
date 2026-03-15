import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useConfirm } from '@/hooks/use-confirm';
import { cn } from '@/lib/utils';
import { SharedData } from '@/types';
import parentescos from '@/utils/parentesco.json';
import { usePage } from '@inertiajs/react';
import { Users2 } from 'lucide-react';
import { useRef } from 'react';
import { Controller, useFieldArray, UseFormReturn } from 'react-hook-form';
import z from 'zod';
import { schema } from '../schema';

type Props = {
    form: UseFormReturn<z.infer<typeof schema>>;
};
export default function CompleteCardParientes({ form }: Props) {
    const { t_estado_civil } = usePage<SharedData>().props;
    const confirm = useConfirm();

    const ref = useRef<HTMLDivElement>(null);

    const { fields, append, remove } = useFieldArray({
        control: form.control, // control props comes from useForm (optional: if you are using FormProvider)
        name: 'parientes', // unique name for your Field Array
    });

    const getDefaultAccordeonValue = () => {
        if (fields.length === 0) {
            return undefined;
        }
        return fields[0].id;
    };

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Información Familiar</CardTitle>
                </CardHeader>
                <CardContent>
                    {fields.length === 0 && (
                        <p className="mb-6 text-center text-sm">
                            No hay resultados.
                            <br />
                            Intente agregar un nuevo familiar.
                        </p>
                    )}
                    {fields.length > 0 && (
                        <Accordion type="multiple" ref={ref} className="mb-6" defaultValue={[getDefaultAccordeonValue() ?? '']}>
                            {fields.map((field, index) => (
                                <AccordionItem value={field.id} key={field.id}>
                                    <AccordionTrigger
                                        className={cn({
                                            'text-destructive': form.formState.errors.parientes?.[index],
                                        })}
                                    >
                                        <span className="flex items-center gap-2">
                                            <Users2 className="size-5" />
                                            INFORMACIÓN FAMILIAR N°{index + 1}
                                        </span>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-6 lg:grid-cols-2">
                                            <Controller
                                                control={form.control}
                                                name={`parientes.${index}.ap`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.ap`}>Apellido Paterno</FieldLabel>
                                                        <Input id={`pariente.${index}.ap`} aria-invalid={fieldState.invalid} {...field} />
                                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                    </Field>
                                                )}
                                            />
                                            <Controller
                                                control={form.control}
                                                name={`parientes.${index}.am`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.am`}>Apellido Materno</FieldLabel>
                                                        <Input id={`pariente.${index}.am`} aria-invalid={fieldState.invalid} {...field} />
                                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                    </Field>
                                                )}
                                            />
                                            <Controller
                                                control={form.control}
                                                name={`parientes.${index}.nombres`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.nombres`}>Nombres</FieldLabel>
                                                        <Input id={`pariente.${index}.nombres`} aria-invalid={fieldState.invalid} {...field} />
                                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                    </Field>
                                                )}
                                            />
                                            <Controller
                                                control={form.control}
                                                name={`parientes.${index}.tipo_parentesco`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.tipo_parentesco`}>Tipo de parentesco</FieldLabel>
                                                        <Select {...field} onValueChange={field.onChange}>
                                                            <SelectTrigger aria-invalid={fieldState.invalid}>
                                                                <SelectValue placeholder="Seleccione" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                {parentescos.map((parentesco) => (
                                                                    <SelectItem key={parentesco.value} value={parentesco.value}>
                                                                        {parentesco.label}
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
                                                name={`parientes.${index}.cod_est_civ`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.cod_est_civ`}>Estado civil</FieldLabel>
                                                        <Select {...field} onValueChange={field.onChange}>
                                                            <SelectTrigger aria-invalid={fieldState.invalid}>
                                                                <SelectValue placeholder="Seleccione" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                {t_estado_civil.map((estadoCivil) => (
                                                                    <SelectItem key={estadoCivil.cod_est_civ} value={estadoCivil.cod_est_civ}>
                                                                        {estadoCivil.desc_est_civ}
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
                                                name={`parientes.${index}.ocupacion`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.ocupacion`}>Profesion o Ocupación Actual</FieldLabel>
                                                        <Input id={`pariente.${index}.ocupacion`} aria-invalid={fieldState.invalid} {...field} />
                                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                    </Field>
                                                )}
                                            />
                                            <Controller
                                                control={form.control}
                                                name={`parientes.${index}.centro_ocupacion`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.centro_ocupacion`}>
                                                            Centro Trabajo o Estudios
                                                        </FieldLabel>
                                                        <Input
                                                            id={`pariente.${index}.centro_ocupacion`}
                                                            aria-invalid={fieldState.invalid}
                                                            {...field}
                                                        />
                                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                    </Field>
                                                )}
                                            />
                                            <Controller
                                                control={form.control}
                                                name={`parientes.${index}.dir_ocupacion`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.dir_ocupacion`}>
                                                            Direccion Trabajo o Estudios
                                                        </FieldLabel>
                                                        <Input id={`pariente.${index}.dir_ocupacion`} aria-invalid={fieldState.invalid} {...field} />
                                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                    </Field>
                                                )}
                                            />
                                            <Controller
                                                control={form.control}
                                                name={`parientes.${index}.celular`}
                                                render={({ field, fieldState }) => (
                                                    <Field data-invalid={fieldState.invalid}>
                                                        <FieldLabel htmlFor={`pariente.${index}.celular`}>Telefono o Celular</FieldLabel>
                                                        <Input id={`pariente.${index}.celular`} aria-invalid={fieldState.invalid} {...field} />
                                                        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                                    </Field>
                                                )}
                                            />

                                            <div className="col-span-full">
                                                <Controller
                                                    control={form.control}
                                                    name={`parientes.${index}.is_paga_pension`}
                                                    render={({ field, fieldState }) => (
                                                        <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                                                            <Checkbox
                                                                aria-invalid={fieldState.invalid}
                                                                id={`pariente.${index}.is_paga_pension`}
                                                                name={`pariente.${index}.is_paga_pension`}
                                                                checked={field.value}
                                                                onCheckedChange={field.onChange}
                                                            />
                                                            <FieldLabel htmlFor={`pariente.${index}.is_paga_pension`}>
                                                                ¿Es responsable de los pagos de la pensión?
                                                            </FieldLabel>
                                                        </Field>
                                                    )}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex justify-end">
                                            <Button
                                                type="button"
                                                onClick={() =>
                                                    confirm({
                                                        title: 'Eliminar Familiar',
                                                        description: '¿Estás seguro de eliminar la información de este familiar?',
                                                        onConfirm: () => remove(index),
                                                    })
                                                }
                                                variant="outline"
                                            >
                                                Eliminar Familiar
                                            </Button>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    )}
                    <div className="text-center">
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => {
                                append({
                                    id: crypto.randomUUID(), //random string
                                    ap: '',
                                    am: '',
                                    nombres: '',
                                    fec_nac: new Date(),
                                    tipo_parentesco: '',
                                    cod_est_civ: '',
                                    celular: '',
                                    is_paga_pension: false,
                                });
                            }}
                            className="text-muted-foreground"
                        >
                            Nuevo Familiar
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
