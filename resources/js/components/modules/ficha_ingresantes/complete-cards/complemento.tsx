import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import tipoSangre from '@/utils/tipo_sangre.json';
import tipoSeguro from '@/utils/tipo_seguro_medico.json';
import { useEffect } from 'react';
import { Controller, UseFormReturn } from 'react-hook-form';
import z from 'zod';
import { schema } from '../schema';

type Props = {
    form: UseFormReturn<z.infer<typeof schema>>;
};
export default function CompleteCardComplemento({ form: { control, watch, setValue } }: Props) {
    const ifHermanos = watch('if_hermanos');

    useEffect(() => {
        if (!ifHermanos) {
            setValue('hermanos_comentario', undefined);
        }
    }, [ifHermanos, setValue]);
    return (
        <Card>
            <CardHeader>
                <CardTitle>Información Complementaria</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 gap-x-4 gap-y-6 lg:grid-cols-2">
                    <Controller
                        name="cod_seg_med"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="cod_seg_med">Seguro Médico</FieldLabel>
                                <Select {...field} onValueChange={field.onChange}>
                                    <SelectTrigger aria-invalid={fieldState.invalid} id="cod_seg_med">
                                        <SelectValue placeholder="Seleccione" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {tipoSeguro.map((tipo) => (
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
                        name="cod_sang"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="cod_sang">Grupo Sanguineo</FieldLabel>
                                <Select {...field} onValueChange={field.onChange}>
                                    <SelectTrigger aria-invalid={fieldState.invalid} id="cod_sang">
                                        <SelectValue placeholder="Seleccione" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {tipoSangre.map((tipo) => (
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
                </div>
                <Controller
                    control={control}
                    name="if_discapacidad"
                    render={({ field: { onChange, value, ...field }, fieldState }) => (
                        <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                            <Checkbox {...field} aria-invalid={fieldState.invalid} id="if_discapacidad" checked={value} onCheckedChange={onChange} />
                            <FieldLabel htmlFor="if_discapacidad">¿Presenta alguna discapacidad?</FieldLabel>
                        </Field>
                    )}
                />
                <Controller
                    control={control}
                    name="if_enfermedad"
                    render={({ field: { onChange, value, ...field }, fieldState }) => (
                        <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                            <Checkbox {...field} aria-invalid={fieldState.invalid} id="if_enfermedad" checked={value} onCheckedChange={onChange} />
                            <FieldLabel htmlFor="if_enfermedad">¿Padece alguna enfermedad?</FieldLabel>
                        </Field>
                    )}
                />
                <div>
                    <Controller
                        control={control}
                        name="if_hermanos"
                        render={({ field: { onChange, value, ...field }, fieldState }) => (
                            <Field orientation="horizontal" data-invalid={fieldState.invalid}>
                                <Checkbox {...field} aria-invalid={fieldState.invalid} id="if_hermanos" checked={value} onCheckedChange={onChange} />
                                <FieldLabel htmlFor="if_hermanos">¿Tiene hermanos en esta casa de estudios?</FieldLabel>
                            </Field>
                        )}
                    />
                    {watch('if_hermanos') && (
                        <div className="mt-2">
                            <Controller
                                control={control}
                                name="hermanos_comentario"
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <Input
                                            {...field}
                                            aria-invalid={fieldState.invalid}
                                            id="hermanos_comentario"
                                            placeholder="Escriba en qué facultades..."
                                        />
                                    </Field>
                                )}
                            />
                        </div>
                    )}
                </div>
                <Controller
                    control={control}
                    name="comentarios"
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                            <FieldLabel htmlFor="comentarios">Comentarios</FieldLabel>
                            <Textarea
                                {...field}
                                aria-invalid={fieldState.invalid}
                                id="comentarios"
                                placeholder="Añada otra información que estime necesaria"
                            />
                        </Field>
                    )}
                />
            </CardContent>
        </Card>
    );
}
