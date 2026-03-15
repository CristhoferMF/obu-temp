import { ActivityCard, ActivityCardSkeleton } from '@/components/actividades_extracurriculares/activity-card';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/app-layout';
import getActivityTemplate from '@/lib/getActivityTemplate';
import { MCursoActExt, SharedData } from '@/types';
import arrayGroupBy from '@/utils/arrayGroupBy';
import { usePage } from '@inertiajs/react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Calendar, CheckCircle2, CircleDot, Clock, MapPin, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';
import toast from 'react-hot-toast';

type InscripcionActividadExtra = {
    id: number;
    m_curso_act_ext_id: number;
};

type Props = {
    matriculado: {
        alumno: string;
        cod_esc: string;
        dni: string;
        codalu: string;
        cel: string;
        mail_inst: string;
        mail_pers: string;
        [key: string]: string;
    };
};

const template = getActivityTemplate();

function formatTime(time?: string): string {
    if (!time || time === 'NULL') return '-';
    return time.slice(0, 5);
}
function formatDate(dateStr?: string): string {
    if (!dateStr || dateStr === 'NULL') return 'Por coordinar';
    const date = new Date(dateStr + 'T05:00:00.000Z'); // Forzar 000
    return date.toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function Page({ matriculado }: Props) {
    const { t_periodo, t_escuela } = usePage<SharedData & Props>().props;

    const [step, setStep] = useState(1);
    const [selectedMCursoActExt, setSelectedMCursoActExt] = useState<number | null>(null);

    const submitButton = useRef<HTMLButtonElement>(null);

    const activePeriodo = t_periodo.find((periodo) => periodo.estado);
    if (!activePeriodo) {
        throw new Error('Missing activePeriodo');
    }

    const { data: cursoExtHorariosData, isLoading } = useQuery({
        queryKey: ['mCursoActExt.index', activePeriodo.codper],
        queryFn: () => {
            return axios
                .get<MCursoActExt[]>(route('m-curso-act-ext.index'), {
                    params: {
                        codper: activePeriodo.codper,
                    },
                })
                .then((response) => response.data);
        },
    });

    const { data: inscripciones, refetch: refetchInscripciones } = useQuery({
        queryKey: ['inscripcion-actividad-extra.index'],
        queryFn: () => {
            return axios.get<InscripcionActividadExtra[]>(route('inscripcion-actividad-extra.index')).then((response) => response.data);
        },
    });

    const cursoExtHorariosGrouped = arrayGroupBy(
        cursoExtHorariosData?.filter((horario) => !inscripciones?.some((inscripcion) => inscripcion.m_curso_act_ext_id === horario.id)) || [],
        'desc_act',
    );
    const cursoExtHorarios = Object.keys(cursoExtHorariosGrouped).map((key) => ({
        name: key,
        horarios: cursoExtHorariosGrouped[key],
    }));
    console.log(cursoExtHorarios);

    const isStepOneValid = selectedMCursoActExt !== null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const formData = new FormData(e.target as HTMLFormElement);

        toast.promise(
            async () => {
                if (submitButton.current) {
                    submitButton.current.disabled = true;
                }
                await axios.post(route('inscripcion-actividad-extra.store'), {
                    m_curso_act_ext_id: selectedMCursoActExt,
                    codper: activePeriodo.codper,
                    ...Object.fromEntries(formData.entries()),
                });
                await refetchInscripciones();
                if (submitButton.current) {
                    submitButton.current.disabled = false;
                }
                setSelectedMCursoActExt(null);
                setStep(1);
            },
            {
                loading: 'Inscribiendo...',
                success: 'Inscripción exitosa',
                error: (error) => error.response.data.message || error.message || 'Error en la inscripción',
            },
        );
    };

    const handleDelete = () => {
        toast.promise(
            async () => {
                await axios.post(route('inscripcion-actividad-extra.destroy', inscripciones?.[0].id as number), {
                    _method: 'DELETE',
                });
                await refetchInscripciones();
            },
            {
                loading: 'Eliminando inscripción...',
                success: 'Inscripción eliminada exitosamente',
                error: (error) => error.response.data.message || error.message || 'Error al eliminar la inscripción',
            },
        );
    };

    return (
        <AppLayout>
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
                {/* Header */}
                <div className="relative h-64 w-full overflow-hidden rounded-md md:h-80">
                    <img src="/images/header.jpg" alt="Actividades curriculares" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/30 to-black/0"></div>
                    <div className="relative z-10 flex h-full items-center justify-start p-0">
                        <h2 className="rounded-tr-full rounded-br-full bg-red-700/75 px-10 py-4 text-start text-xl font-bold tracking-wide text-white md:text-2xl">
                            Actividades
                            <br /> Extracurriculares
                        </h2>
                    </div>
                </div>
                {/* Resumen de inscripciones existentes */}
                {inscripciones && inscripciones.length > 0 && (
                    <Card className="mb-8 border-primary/20 lg:min-w-xl">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg">Mis Inscripciones Actuales</CardTitle>
                            <CardDescription>
                                Ya estás inscrito en {inscripciones.length} actividad{inscripciones.length > 1 ? 'es' : ''}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {inscripciones.map((inscripcion) => {
                                    const cursoExtHorario = cursoExtHorariosData?.find((curso) => curso.id === inscripcion.m_curso_act_ext_id);

                                    if (!cursoExtHorario) return null;

                                    return (
                                        <div
                                            key={inscripcion.id}
                                            className="flex items-center justify-between rounded-lg border border-border bg-muted/50 p-4"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div
                                                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-card ${template[cursoExtHorario.desc_act]?.color}`}
                                                >
                                                    {template[cursoExtHorario.desc_act]?.icon}
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-foreground">
                                                        {template[cursoExtHorario.desc_act]?.displayName}
                                                    </h4>
                                                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="h-3 w-3" />
                                                            <span>
                                                                {formatDate(cursoExtHorario.fec_ini) === formatDate(cursoExtHorario.fec_fin) ? (
                                                                    formatDate(cursoExtHorario.fec_ini)
                                                                ) : (
                                                                    <>
                                                                        {formatDate(cursoExtHorario.fec_ini)} - {formatDate(cursoExtHorario.fec_fin)}
                                                                    </>
                                                                )}
                                                            </span>
                                                            <Clock className="ml-2 h-3 w-3" />
                                                            {formatTime(cursoExtHorario.hor_ini)} - {formatTime(cursoExtHorario.hor_fin)}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <MapPin className="h-3 w-3" />

                                                            {template[cursoExtHorario.desc_act]?.location}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline" className="border-primary/30 text-primary">
                                                    Inscrito
                                                </Badge>
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                            <span className="sr-only">Eliminar inscripción</span>
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Eliminar inscripción</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                ¿Estás seguro de eliminar tu inscripción a{' '}
                                                                <strong>{template[cursoExtHorario.desc_act]?.displayName}</strong> en el horario{' '}
                                                                <strong>
                                                                    {formatTime(cursoExtHorario.hor_ini)} - {formatTime(cursoExtHorario.hor_fin)}
                                                                </strong>
                                                                ?
                                                                <br />
                                                                <br />
                                                                Esta acción no se puede deshacer.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                                            <AlertDialogAction onClick={() => handleDelete()}>Eliminar</AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                )}

                <Separator />
                <div>
                    <div className="mt-6 mb-8 flex items-center justify-center gap-4">
                        <div className="flex items-center gap-2">
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                                    step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                                }`}
                            >
                                {step > 1 ? <CheckCircle2 className="h-5 w-5" /> : '1'}
                            </div>
                            <span className="text-sm font-medium text-foreground">Seleccionar Actividad</span>
                        </div>
                        <div className="h-0.5 w-12 bg-border" />
                        <div className="flex items-center gap-2">
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                                    step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                                }`}
                            >
                                {step > 2 ? <CheckCircle2 className="h-5 w-5" /> : '2'}
                            </div>
                            <span className="text-sm font-medium text-foreground">Datos Personales</span>
                        </div>
                    </div>

                    {/* Step 1: Select Activity */}
                    {step === 1 && (
                        <div className="space-y-6">
                            <div className="mb-8 text-center">
                                <h2 className="mb-2 text-xl font-semibold text-foreground">Selecciona tu actividad extracurricular</h2>
                                <p className="text-muted-foreground">Elige una de las siguientes actividades disponibles</p>
                            </div>

                            {isLoading ? (
                                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    {[1, 2, 3, 4, 5, 6].map((_, index) => (
                                        <ActivityCardSkeleton key={index} />
                                    ))}
                                </div>
                            ) : (
                                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                    {cursoExtHorarios.map((cursoExtHorario) => (
                                        <ActivityCard
                                            key={cursoExtHorario.name}
                                            name={cursoExtHorario.name}
                                            mCursoActExts={cursoExtHorario.horarios}
                                            isSelected={!!cursoExtHorario.horarios.find((horario) => horario.id === selectedMCursoActExt)}
                                            selectedMCursoActExt={selectedMCursoActExt}
                                            onSelect={setSelectedMCursoActExt}
                                        />
                                    ))}
                                </div>
                            )}

                            <div className="mt-8 flex justify-center">
                                <Button size="lg" disabled={!isStepOneValid} onClick={() => setStep(2)} className="px-8">
                                    Continuar
                                    <CircleDot className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    )}

                    {/* Step 2: Personal Information */}
                    {step === 2 && (
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Completa tus datos personales</CardTitle>
                                <CardDescription>
                                    Ingresa tu información para completar la preinscripción a{' '}
                                    <strong>{cursoExtHorariosData?.find((a) => a.id === selectedMCursoActExt)?.desc_act}</strong>
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="firstName">Nombres</Label>
                                        <Input
                                            id="firstName"
                                            name="firstName"
                                            disabled
                                            defaultValue={matriculado.alumno}
                                            placeholder="Ingresa tus nombres"
                                        />
                                    </div>

                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="email">Correo Institucional</Label>
                                            <Input
                                                id="email"
                                                name="email"
                                                disabled
                                                type="email"
                                                defaultValue={matriculado.mail_inst}
                                                placeholder="tu.correo@universidad.edu"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="mail_pers">Correo Personal</Label>
                                            <Input
                                                id="mail_pers"
                                                name="mail_pers"
                                                type="email"
                                                required
                                                defaultValue={matriculado.mail_pers}
                                                placeholder="tu.correo@personal.com"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="studentId">Código de Estudiante</Label>
                                            <Input
                                                id="studentId"
                                                defaultValue={matriculado.codalu}
                                                name="studentId"
                                                placeholder="Ej: 20210001"
                                                disabled
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="cel">Teléfono</Label>
                                            <Input
                                                id="cel"
                                                name="cel"
                                                type="tel"
                                                required
                                                placeholder="Ej: 999888777"
                                                defaultValue={matriculado.cel}
                                                pattern="[0-9]{9}"
                                                maxLength={9}
                                                inputMode="numeric"
                                                title="Debe contener exactamente 9 números"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="career">Escuela</Label>
                                        <Input
                                            id="career"
                                            name="career"
                                            defaultValue={t_escuela.find((escuela) => escuela.codigo === matriculado.cod_esc)?.desc_esc}
                                            disabled
                                            placeholder="Ingresa tu carrera"
                                        />
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1">
                                            Volver
                                        </Button>
                                        <Button type="submit" className="flex-1" ref={submitButton}>
                                            Completar Preinscripción
                                        </Button>
                                    </div>
                                </form>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
