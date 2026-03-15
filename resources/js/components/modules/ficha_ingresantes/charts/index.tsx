import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface FichaIngresantesChartsProps {
    selectedPeriod?: string;
}

interface ChartsData {
    total: number;
    completados: number;
    pendientes: number;
    notificados: number;
    porEstado: Array<{ name: string; value: number; color: string }>;
    tendenciaSemanal: Array<{ semana: string; completados: number; nuevos: number }>;
    distribucionEscuelas: Array<{ escuela: string; cantidad: number; color: string }>;
}

export default function FichaIngresantesCharts({ selectedPeriod }: FichaIngresantesChartsProps) {
    const {
        data: chartsData,
        isLoading,
        error,
    } = useQuery<ChartsData>({
        queryKey: ['ficha-ingresantes-charts', selectedPeriod],
        queryFn: async (): Promise<ChartsData> => {
            const response = await axios.post<ChartsData>(route('ficha-ingresantes.charts'), {
                codper: selectedPeriod || null,
            });
            return response.data;
        },
        enabled: true, // Always enabled, works with or without selectedPeriod
    });

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                        <CardHeader className="space-y-2">
                            <div className="h-4 w-3/4 rounded bg-gray-200"></div>
                        </CardHeader>
                        <CardContent>
                            <div className="h-32 rounded bg-gray-200"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        );
    }

    if (error || !chartsData) {
        return (
            <Card>
                <CardContent className="p-6">
                    <p className="text-center text-red-500">Error al cargar los datos de los charts</p>
                </CardContent>
            </Card>
        );
    }

    const porcentajeCompletados = chartsData.total > 0 ? (chartsData.completados / chartsData.total) * 100 : 0;
    const porcentajePendientes = chartsData.total > 0 ? (chartsData.pendientes / chartsData.total) * 100 : 0;
    const porcentajeNotificados = chartsData.total > 0 ? (chartsData.notificados / chartsData.total) * 100 : 0;

    return (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Card 1: Resumen General */}
            <Card className="col-span-1 md:col-span-2 lg:col-span-1">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Resumen general</CardTitle>
                    <div className="h-4 w-4 text-muted-foreground">📊</div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="text-2xl font-bold">{chartsData.total}</div>
                        <p className="text-xs text-muted-foreground">Total de ingresantes matriculados</p>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Completados</span>
                                <Badge variant="outline" className="bg-green-500 text-primary-foreground">
                                    {chartsData.completados} ({porcentajeCompletados.toFixed(1)}%)
                                </Badge>
                            </div>
                            <div className="h-2 w-full rounded-full bg-gray-200">
                                <div
                                    className="h-2 rounded-full bg-green-500 transition-all duration-300"
                                    style={{ width: `${porcentajeCompletados}%` }}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Pendientes</span>
                                <Badge variant="secondary">
                                    {chartsData.pendientes} ({porcentajePendientes.toFixed(1)}%)
                                </Badge>
                            </div>
                            <div className="h-2 w-full rounded-full bg-orange-100">
                                <div
                                    className="h-2 rounded-full bg-orange-500 transition-all duration-300"
                                    style={{ width: `${porcentajePendientes}%` }}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <span className="text-sm">Notificados</span>
                                <Badge variant="outline" className="bg-blue-500 text-primary-foreground">
                                    {chartsData.notificados} ({porcentajeNotificados.toFixed(1)}%)
                                </Badge>
                            </div>
                            <div className="h-2 w-full rounded-full bg-blue-100">
                                <div
                                    className="h-2 rounded-full bg-blue-500 transition-all duration-300"
                                    style={{ width: `${porcentajeNotificados}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Card 2: Distribución por Escuelas */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Resumen de completados por escuela</CardTitle>
                    <div className="h-4 w-4 text-muted-foreground">🏫</div>
                </CardHeader>
                <CardContent>
                    {chartsData.distribucionEscuelas.length === 0 && (
                        <div className="flex h-full items-center justify-center text-sm">Sin resultados</div>
                    )}
                    <ResponsiveContainer width="100%" height={200} className={chartsData.distribucionEscuelas.length === 0 ? 'hidden' : ''}>
                        <PieChart>
                            <Pie
                                data={chartsData.distribucionEscuelas}
                                cx="50%"
                                cy="50%"
                                innerRadius={40}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="cantidad"
                            >
                                {chartsData.distribucionEscuelas.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="mt-2 space-y-1">
                        {chartsData.distribucionEscuelas.map((item, index) => (
                            <div key={index} className="flex items-center justify-between text-xs">
                                <div className="flex items-center">
                                    <div className="mr-2 h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span>{item.escuela}</span>
                                </div>
                                <span className="font-medium">{item.cantidad}</span>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Card 3: Tendencia Semanal */}
            <Card className="col-span-1 md:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Tendencia semanal</CardTitle>
                    <div className="h-4 w-4 text-muted-foreground">📈</div>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={chartsData.tendenciaSemanal}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="semana" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="completados" stroke="#10b981" strokeWidth={2} name="Completados" />
                            <Line type="monotone" dataKey="nuevos" stroke="#3b82f6" strokeWidth={2} name="Nuevos" />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}
