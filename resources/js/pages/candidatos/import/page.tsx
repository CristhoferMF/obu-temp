import { columns, Row } from '@/components/candidatos/import/datatable-columns';
import ImportAlertDialog from '@/components/candidatos/import/import-alert-dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { SharedData } from '@/types';
import { CUSTOM_EVENTS } from '@/utils/constants';
import { Head, router, usePage } from '@inertiajs/react';
import axios from 'axios';
import jaroWinkler from 'jaro-winkler';
import { AlertCircleIcon, InfoIcon } from 'lucide-react';
import Papa from 'papaparse';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

function findBestMatch<T>(word: string, list: T[], searchBy: (item: T) => string, minScore = 0.8) {
    const items = list
        .map((item) => ({
            item,
            score: jaroWinkler(word.toLowerCase(), searchBy(item).toLowerCase()),
        }))
        .filter((r) => r.score >= minScore)
        .sort((a, b) => b.score - a.score);

    if (items.length > 0) {
        return items[0];
    }
    return { item: null, score: 0 };
}

const CandidatosImportPage = () => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const params = new URLSearchParams(window.location.search);

    const { t_escuela, t_beneficio_beca, t_beneficio_motivo } = usePage<SharedData>().props;

    const [file, setFile] = useState<File>();
    const [data, setData] = useState<Row[]>();
    const [errors, setErrors] = useState<string[]>([]);
    const [openAlert, setOpenAlert] = useState(false);

    const sapCodPeriodo = params.get('sap_codperiodo') as string;

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const csv = formData.get('csv');
        setFile(csv as File);

        e.currentTarget.reset();
    };

    const handleStoreImport = async () => {
        if (buttonRef.current) {
            buttonRef.current.disabled = true;
        }
        await toast.promise(
            axios
                .post(route('candidatos.store_import'), {
                    data: data?.map((row) => ({
                        nummat: row.nummat,
                        dni: row.dni,
                        alumno: row.nombres,
                        cod_esc: row.escuela.codigo,
                        cod_beca: row.beca.cod_beca,
                        cod_motivo: row.motivo.cod_motivo,
                    })),
                    sap_codperiodo: sapCodPeriodo,
                })
                .finally(() => {
                    if (buttonRef.current) {
                        buttonRef.current.disabled = false;
                    }
                }),
            {
                loading: 'Importando candidatos',
                success: 'Candidatos importados correctamente',
                error: (error) => {
                    console.error(error);
                    return error.response?.data?.message ?? 'Error al importar candidatos';
                },
            },
        );
        setFile(undefined);
        setData(undefined);
    };

    const validateHeaders = (headers: string[]) => {
        const requiredHeaders = ['dni', 'codigo', 'escuela', 'nombres', 'beca', 'reglamento', 'motivo'];
        const difference = requiredHeaders.filter((header) => !headers.includes(header));
        if (difference.length > 0) {
            throw new Error(`Faltan los siguientes encabezados: ${difference.join(', ')}`);
        }
    };

    const handleGenerateFromDB = async () => {
        await toast.promise(
            axios.post<{
                status: string;
            }>(route('api.candidatos.generate'), {
                codper: sapCodPeriodo,
            }),
            {
                loading: 'Generando candidatos',
                success: 'Se están generando los candidatos. Por favor, espere a que los resultados aparezcan en la tabla.',
                error: (error) => {
                    console.error(error);
                    return error.response?.data?.message ?? 'Error al generar candidatos';
                },
            },
        );
        router.visit(route('candidatos.index'));
    };

    useEffect(() => {
        if (!file) {
            setData(undefined);
            return;
        }

        Papa.parse<{ [key: string]: string }>(file, {
            header: true,
            complete: (results) => {
                const headers = Object.keys(results.data[0]);
                try {
                    validateHeaders(headers);
                } catch (error) {
                    console.error(error);
                    setFile(undefined);
                    if (error instanceof Error) {
                        toast.error(error.message);
                    }
                    return;
                }
                const errors: string[] = [];
                const mappedData: Row[] = results.data.map((values, index) => {
                    const escuela = findBestMatch(values['escuela'], t_escuela, (escuela) => escuela.desc_esc);
                    if (!escuela.item) {
                        errors.push(`No se encontro la escuela ${values['escuela']} para la fila ${index + 1}`);
                    }
                    const beca = findBestMatch(values['beca'], t_beneficio_beca, (beca) => beca.desc_beca.replace('BECA', ''));
                    if (!beca.item) {
                        errors.push(`No se encontro la beca ${values['beca']} para la fila ${index + 1}`);
                    }
                    // TODO: crear un findBestMatch por para cod_tipmot
                    const reglamento = findBestMatch(
                        values['reglamento'],
                        t_beneficio_motivo.map((motivo) => ({ cod_tipmot: motivo.cod_tipmot, tipo_motivo: motivo.tipo_motivo })),
                        (motivo) => motivo.tipo_motivo,
                    );
                    if (!reglamento.item) {
                        errors.push(`No se encontro el reglamento ${values['reglamento']} para la fila ${index + 1}`);
                    }

                    const motivo = findBestMatch(
                        values['motivo'],
                        t_beneficio_motivo.filter((motivo) => motivo.cod_tipmot === reglamento.item?.cod_tipmot),
                        (motivo) => motivo.desc_motivo,
                    );
                    if (!motivo.item) {
                        errors.push(`No se encontro el motivo ${values['motivo']} para la fila ${index + 1}`);
                    }
                    return {
                        dni: values['dni'],
                        cod_alu: values['codigo'],
                        escuela: {
                            raw: values['escuela'],
                            codigo: escuela.item?.codigo ?? '',
                            desc_esc: escuela.item?.desc_esc ?? '',
                        },
                        nombres: values['nombres'],
                        beca: {
                            raw: values['beca'],
                            cod_beca: beca.item?.cod_beca ?? '',
                            desc_beca: beca.item?.desc_beca ?? '',
                        },
                        reglamento: {
                            raw: values['reglamento'],
                            tipo_motivo: reglamento.item?.tipo_motivo ?? '',
                        },
                        motivo: {
                            raw: values['motivo'],
                            cod_motivo: motivo.item?.cod_motivo ?? '',
                            desc_motivo: motivo.item?.desc_motivo ?? '',
                        },
                    };
                });
                setErrors(errors);
                setData(mappedData);
            },
        });
    }, [file, t_beneficio_beca, t_escuela, t_beneficio_motivo]);

    const showForm = !file;
    const showTable = data;

    return (
        <AppLayout>
            <Head title="Candidatos" />
            <div className="grid gap-4">
                <Card>
                    <CardHeader>
                        <CardTitle>Importar Candidatos</CardTitle>
                        <CardDescription>
                            Importar candidatos para el periodo <b>{sapCodPeriodo}</b>
                        </CardDescription>
                    </CardHeader>
                    {showForm && (
                        <CardContent className="space-y-4">
                            <form onSubmit={handleSubmit}>
                                <FieldGroup className="max-w-lg">
                                    <FieldSet>
                                        <Field>
                                            <Tooltip>
                                                <TooltipTrigger asChild>
                                                    <FieldLabel htmlFor="csv">
                                                        Archivo <InfoIcon className="-ml-1 inline-block size-4" />
                                                    </FieldLabel>
                                                </TooltipTrigger>
                                                <TooltipContent side="left" className="bg-black fill-black text-sm text-white">
                                                    <p>
                                                        El archivo debe tener los siguientes encabezados:
                                                        <br /> dni, codigo, escuela, nombres, beca, reglamento, motivo
                                                    </p>
                                                </TooltipContent>
                                            </Tooltip>
                                            <Input type="file" id="csv" name="csv" required accept=".csv" />
                                        </Field>
                                    </FieldSet>
                                    <Field orientation="horizontal">
                                        <Button type="submit">Previsualizar</Button>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() => window.dispatchEvent(new CustomEvent(CUSTOM_EVENTS.ALERT_DIALOG_IMPORT))}
                                        >
                                            Generar desde la BD
                                        </Button>
                                    </Field>
                                </FieldGroup>
                            </form>
                        </CardContent>
                    )}
                </Card>
                {showTable && (
                    <Card>
                        <CardHeader className="flex justify-between gap-2">
                            <div className="flex w-full items-end justify-between">
                                <div className="space-y-2">
                                    <CardTitle>Previsualizar</CardTitle>
                                    {file && (
                                        <CardDescription>
                                            Previsualización del archivo CSV:
                                            <pre className="ml-2 inline text-xs font-semibold">{file.name}</pre>
                                        </CardDescription>
                                    )}
                                </div>
                                <div className="text-right">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        onClick={() => {
                                            setFile(undefined);
                                            setData(undefined);
                                        }}
                                    >
                                        Reiniciar
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {errors.length > 0 && (
                                <Alert variant={'destructive'}>
                                    <AlertCircleIcon />
                                    <AlertTitle>Advertencia</AlertTitle>
                                    <AlertDescription>
                                        <ul>
                                            {errors.map((error, index) => (
                                                <li key={index}>{error}</li>
                                            ))}
                                        </ul>
                                    </AlertDescription>
                                </Alert>
                            )}
                            <DataTable columns={columns} data={data ?? []} />
                            <Button type="button" ref={buttonRef} onClick={() => setOpenAlert(true)} disabled={errors.length > 0}>
                                Importar
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </div>
            <AlertDialog
                open={openAlert}
                onOpenChange={(isOpen) => {
                    if (openAlert && !isOpen) {
                        setOpenAlert(false);
                    }
                    if (!openAlert && isOpen) {
                        setOpenAlert(true);
                    }
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Importar candidatos</AlertDialogTitle>
                        <AlertDialogDescription>No salga de esta pagina mientras se importan los candidatos</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={handleStoreImport}>Continuar</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            <ImportAlertDialog handleClick={handleGenerateFromDB} />
        </AppLayout>
    );
};

export default CandidatosImportPage;
