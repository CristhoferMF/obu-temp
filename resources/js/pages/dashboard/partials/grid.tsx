import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ESTADO_SOLICITUD } from '@/utils/constants';
import axios from 'axios';
import { CheckCircle, Clock, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

type Props = {
    children?: React.ReactNode;
    sapCodPeriodo: string;
};

export default function DashboardGrid({ sapCodPeriodo }: Props) {
    const [becas, setBecas] = useState<{ cod_beca: string; cantidad: number }[]>([]);

    const [kpis, setKpis] = useState({
        [ESTADO_SOLICITUD.PENDIENTE]: 0,
        [ESTADO_SOLICITUD.APROBADO]: 0,
        [ESTADO_SOLICITUD.OBSERVADO]: 0,
        [ESTADO_SOLICITUD.RECHAZADO]: 0,
        [ESTADO_SOLICITUD.ESPERA]: 0,
    });
    // Lógica de cálculo de KPIs
    const totalSolicitudes = Object.values(kpis).reduce((sum, count) => sum + count, 0);
    const solicitudesEnProceso = kpis[ESTADO_SOLICITUD.PENDIENTE] + kpis[ESTADO_SOLICITUD.OBSERVADO] + kpis[ESTADO_SOLICITUD.ESPERA];
    const solicitudesFinalizadas = kpis[ESTADO_SOLICITUD.APROBADO] + kpis[ESTADO_SOLICITUD.RECHAZADO];
    // Array de definición de las tarjetas
    const kpiCards = [
        {
            title: 'Total de Solicitudes',
            value: totalSolicitudes,
            description: 'Incluye todos los estados.',
            icon: <Users className="size-5 text-muted-foreground" />,
            color: 'text-gray-600',
        },
        {
            title: 'En Proceso',
            value: solicitudesEnProceso,
            description: 'Pendientes, Observadas y en Espera.',
            icon: <Clock className="size-5 text-orange-500" />,
            color: 'text-orange-500',
        },
        {
            title: 'Finalizadas',
            value: solicitudesFinalizadas,
            description: `Aprobadas (${kpis[ESTADO_SOLICITUD.APROBADO]}) y Rechazadas (${kpis[ESTADO_SOLICITUD.RECHAZADO]}).`,
            icon: <CheckCircle className="size-5 text-green-500" />,
            color: 'text-green-600',
        },
    ];

    const [tendenciaMensual, setTendenciaMensual] = useState<{ mes: string; count: number }[]>([]);

    useEffect(() => {
        axios
            .get(route('api.solicitudes.chart.cod_beca'), {
                params: {
                    codper: sapCodPeriodo,
                },
            })
            .then((response) => {
                setBecas(response.data);
            })
            .catch(() => {
                toast.error('Error al obtener los datos de las becas');
            });
    }, [sapCodPeriodo]);

    useEffect(() => {
        axios
            .get<{ estado: number; cantidad: number }[]>(route('api.solicitudes.chart.kpi'), {
                params: {
                    codper: sapCodPeriodo,
                },
            })
            .then((response) => {
                setKpis({
                    [ESTADO_SOLICITUD.PENDIENTE]: response.data.find((item) => item.estado === ESTADO_SOLICITUD.PENDIENTE)?.cantidad || 0,
                    [ESTADO_SOLICITUD.APROBADO]: response.data.find((item) => item.estado === ESTADO_SOLICITUD.APROBADO)?.cantidad || 0,
                    [ESTADO_SOLICITUD.OBSERVADO]: response.data.find((item) => item.estado === ESTADO_SOLICITUD.OBSERVADO)?.cantidad || 0,
                    [ESTADO_SOLICITUD.RECHAZADO]: response.data.find((item) => item.estado === ESTADO_SOLICITUD.RECHAZADO)?.cantidad || 0,
                    [ESTADO_SOLICITUD.ESPERA]: response.data.find((item) => item.estado === ESTADO_SOLICITUD.ESPERA)?.cantidad || 0,
                });
            })
            .catch(() => {
                toast.error('Error al obtener los datos de los kpis');
            });
    }, [sapCodPeriodo]);

    useEffect(() => {
        axios
            .get<{ mes: string; count: number }[]>(route('api.solicitudes.chart.tendencia_mensual'), {
                params: {
                    codper: sapCodPeriodo,
                },
            })
            .then((response) => {
                setTendenciaMensual(response.data);
            })
            .catch(() => {
                toast.error('Error al obtener los datos de la tendencia mensual');
            });
    }, [sapCodPeriodo]);

    return (
        <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
            {kpiCards.map((kpi, index) => (
                <Card key={index}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle>{kpi.title}</CardTitle>
                        <div className={`h-6 w-6 ${kpi.color} font-bold`}>{kpi.icon}</div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{kpi.value}</div>
                        <p className="mt-1 text-xs text-muted-foreground">{kpi.description}</p>
                    </CardContent>
                </Card>
            ))}
            <Card>
                <CardHeader>
                    <CardTitle>Distribución de Solicitudes por Beca</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={becas} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                {/* Utiliza colores grises o primarios para mantener la estética de shadcn */}
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

                                <XAxis
                                    dataKey="cod_beca"
                                    stroke="#64748b" // color de texto gris para la etiqueta del eje
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis stroke="#64748b" tickLine={false} axisLine={false} />

                                {/* Tooltip utiliza el estilo por defecto de Recharts, pero se puede personalizar con shadcn */}
                                <Tooltip
                                    contentStyle={{
                                        borderRadius: '0.5rem',
                                        backgroundColor: 'var(--background)',
                                        border: '1px solid var(--border)',
                                    }}
                                />
                                <Bar
                                    dataKey="cantidad"
                                    name="Solicitudes"
                                    fill="var(--primary)"
                                    radius={[4, 4, 0, 0]} // Barras con esquinas redondeadas en la parte superior
                                    className="transition-opacity hover:opacity-80"
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div className="col-span-2">
                <Card className="w-full">
                    <CardHeader>
                        <CardTitle>Tendencia de Solicitudes Creadas</CardTitle>
                        <CardDescription>Solicitudes totales iniciadas por mes.</CardDescription>
                    </CardHeader>

                    <CardContent>
                        <div className="h-[350px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={tendenciaMensual} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                                    {/* Cuadrícula sutil, siguiendo el estilo de shadcn/ui */}
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />

                                    {/* Eje X: Meses */}
                                    <XAxis dataKey="mes" stroke="#64748b" tickLine={false} axisLine={false} padding={{ left: 20, right: 20 }} />

                                    {/* Eje Y: Cantidad */}
                                    <YAxis stroke="#64748b" tickLine={false} axisLine={false} />

                                    {/* Tooltip para mostrar los datos al pasar el ratón */}
                                    <Tooltip
                                        contentStyle={{
                                            borderRadius: '0.5rem',
                                            backgroundColor: 'var(--background)',
                                            border: '1px solid var(--border)',
                                        }}
                                    />

                                    {/* LÍNEA DE TENDENCIA */}
                                    <Line
                                        type="monotone" // Línea suave
                                        dataKey="count"
                                        name="Solicitudes"
                                        stroke="var(--primary)" // Color primario de shadcn
                                        strokeWidth={2}
                                        dot={{ fill: 'var(--primary)', r: 4 }} // Puntos de datos más grandes
                                        activeDot={{ r: 6 }} // Punto activo al pasar el ratón
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
