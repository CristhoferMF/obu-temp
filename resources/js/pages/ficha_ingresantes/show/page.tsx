import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, FichaIngresante, FichaIngresanteAlumno, FichaIngresantePariente, MCliente } from '@/types';
import estadosCiviles from '@/utils/estados_civiles.json';
import parentescos from '@/utils/parentesco.json';
import tipoInstitucion from '@/utils/tipo_institucion.json';
import tipoSangre from '@/utils/tipo_sangre.json';
import tipoSeguro from '@/utils/tipo_seguro_medico.json';
import { getUbigeoInfo } from '@/utils/ubigeo';
import { Head } from '@inertiajs/react';
import { Check, Users2, X } from 'lucide-react';

type Props = {
    fichaIngresante: FichaIngresante & {
        m_cliente: MCliente;
        ficha_ingresante_alumno: FichaIngresanteAlumno;
        ficha_ingresante_parientes: FichaIngresantePariente[];
    };
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('dashboard'),
    },
    {
        title: 'Ficha Ingresantes',
        href: route('ficha-ingresantes.index'),
    },
];

export default function Page({ fichaIngresante }: Props) {
    const { ficha_ingresante_alumno: alumno, ficha_ingresante_parientes: parientes } = fichaIngresante;

    const getEstadoCivilLabel = (value: string) => {
        return estadosCiviles.find((estado) => estado.value === value)?.label || value;
    };

    const getTipoInstitucionLabel = (value: string) => {
        return tipoInstitucion.find((tipo) => tipo.value === value)?.label || value;
    };

    const getTipoSangreLabel = (value: string) => {
        return tipoSangre.find((tipo) => tipo.value === value)?.label || value;
    };

    const getTipoSeguroLabel = (value: string) => {
        return tipoSeguro.find((tipo) => tipo.value === value)?.label || value;
    };

    const getParentescoLabel = (value: string) => {
        return parentescos.find((parentesco) => parentesco.value === value)?.label || value;
    };

    return (
        <AppLayout
            breadcrumbs={[
                ...breadcrumbs,
                {
                    href: route('ficha-ingresantes.show', fichaIngresante.id),
                    title: fichaIngresante.m_cliente.alumno,
                },
            ]}
        >
            <Head>
                <title>{fichaIngresante.m_cliente.alumno}</title>
            </Head>
            <div className="mx-auto mt-6 w-full max-w-6xl space-y-6 px-4">
                <div className="flex items-center justify-between">
                    <CardHeader className="px-0">
                        <CardTitle>Ficha de Ingresante</CardTitle>
                        <CardDescription>Información completa del alumno</CardDescription>
                    </CardHeader>
                    <Badge variant={fichaIngresante.completed_at ? 'default' : 'secondary'}>
                        {fichaIngresante.completed_at ? 'Completada' : 'Pendiente'}
                    </Badge>
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Información Personal */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Información Personal</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="font-medium">Apellido Paterno:</span>
                                    <p className="text-muted-foreground">{fichaIngresante.m_cliente?.ap || ''}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Apellido Materno:</span>
                                    <p className="text-muted-foreground">{fichaIngresante.m_cliente?.am || ''}</p>
                                </div>
                                <div className="col-span-2">
                                    <span className="font-medium">Nombres:</span>
                                    <p className="text-muted-foreground">
                                        {[fichaIngresante.m_cliente?.nom1, fichaIngresante.m_cliente?.nom2, fichaIngresante.m_cliente?.nom3]
                                            .filter(Boolean)
                                            .join(' ')}
                                    </p>
                                </div>
                                <div>
                                    <span className="font-medium">Estado Civil:</span>
                                    <p className="text-muted-foreground">{getEstadoCivilLabel(alumno?.cod_est_civ || '')}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Sexo:</span>
                                    <p className="text-muted-foreground">{alumno?.sexo === 'M' ? 'MASCULINO' : 'FEMENINO'}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Celular:</span>
                                    <p className="text-muted-foreground">{alumno?.cel || ''}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Teléfono:</span>
                                    <p className="text-muted-foreground">{alumno?.tel || ''}</p>
                                </div>
                                <div className="col-span-2 lg:col-span-1">
                                    <span className="font-medium">Correo Institucional:</span>
                                    <p className="break-all text-muted-foreground">{fichaIngresante.m_cliente?.mail_inst || ''}</p>
                                </div>
                                <div className="col-span-2 lg:col-span-1">
                                    <span className="font-medium">Correo Personal:</span>
                                    <p className="break-all text-muted-foreground">{alumno?.mail_pers || ''}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Información Domicilio */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Información Domicilio</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-4 text-sm">
                                <div>
                                    <span className="font-medium">Ubigeo:</span>
                                    <p className="text-muted-foreground">{alumno?.ubigeo_dom || ''}</p>
                                </div>
                                <div className="grid gap-4 lg:grid-cols-3">
                                    <div>
                                        <span className="font-medium">Departamento:</span>
                                        <p className="text-muted-foreground">{getUbigeoInfo(alumno?.ubigeo_dom || '').departamento}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium">Provincia:</span>
                                        <p className="text-muted-foreground">{getUbigeoInfo(alumno?.ubigeo_dom || '').provincia}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium">Distrito:</span>
                                        <p className="text-muted-foreground">{getUbigeoInfo(alumno?.ubigeo_dom || '').distrito}</p>
                                    </div>
                                </div>
                                <div>
                                    <span className="font-medium">Dirección:</span>
                                    <p className="text-muted-foreground">{alumno?.dir_dom || ''}</p>
                                </div>
                                {alumno?.is_alt_ubigeo && (
                                    <>
                                        <div className="border-t pt-4">
                                            <h4 className="mb-2 font-medium">Provincia de Origen</h4>
                                            <div className="space-y-2">
                                                <div>
                                                    <span className="font-medium">Ubigeo:</span>
                                                    <p className="text-muted-foreground">{alumno?.ubigeo_alt || ''}</p>
                                                </div>
                                                <div>
                                                    <span className="font-medium">Dirección:</span>
                                                    <p className="text-muted-foreground">{alumno?.dir_alt || ''}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Información Adicional */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Información Adicional</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 gap-4 text-sm">
                                <div>
                                    <span className="font-medium">Institución Educativa de Procedencia:</span>
                                    <p className="text-muted-foreground">{alumno?.inst_proc || ''}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Tipo de Institución:</span>
                                    <p className="text-muted-foreground">{getTipoInstitucionLabel(alumno?.cod_inst_proc || '')}</p>
                                </div>
                                <div>
                                    <span className="font-medium">¿Tiene trabajo?</span>
                                    <div className="mt-1 flex items-center gap-2">
                                        {alumno?.has_trabajo ? (
                                            <>
                                                <Check className="h-4 w-4 text-green-600" />
                                                <span className="text-green-600">Sí</span>
                                            </>
                                        ) : (
                                            <>
                                                <X className="h-4 w-4 text-red-600" />
                                                <span className="text-red-600">No</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                {alumno?.has_trabajo && alumno?.dir_trabajo && (
                                    <div>
                                        <span className="font-medium">Dirección de trabajo:</span>
                                        <p className="text-muted-foreground">{alumno.dir_trabajo}</p>
                                    </div>
                                )}
                                <div>
                                    <span className="font-medium">¿Aporta pensión?</span>
                                    <div className="mt-1 flex items-center gap-2">
                                        {alumno?.if_aporta_pension ? (
                                            <>
                                                <Check className="h-4 w-4 text-green-600" />
                                                <span className="text-green-600">Sí</span>
                                            </>
                                        ) : (
                                            <>
                                                <X className="h-4 w-4 text-red-600" />
                                                <span className="text-red-600">No</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Información Complementaria */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Información Complementaria</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <span className="font-medium">Seguro Médico:</span>
                                    <p className="text-muted-foreground">{getTipoSeguroLabel(alumno?.cod_seg_med || '')}</p>
                                </div>
                                <div>
                                    <span className="font-medium">Grupo Sanguíneo:</span>
                                    <p className="text-muted-foreground">{getTipoSangreLabel(alumno?.cod_sang || '')}</p>
                                </div>
                                <div>
                                    <span className="font-medium">¿Discapacidad?</span>
                                    <div className="mt-1 flex items-center gap-2">
                                        {alumno?.if_discapacidad ? (
                                            <>
                                                <Check className="h-4 w-4 text-green-600" />
                                                <span className="text-green-600">Sí</span>
                                            </>
                                        ) : (
                                            <>
                                                <X className="h-4 w-4 text-red-600" />
                                                <span className="text-red-600">No</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <span className="font-medium">¿Enfermedad?</span>
                                    <div className="mt-1 flex items-center gap-2">
                                        {alumno?.if_enfermedad ? (
                                            <>
                                                <Check className="h-4 w-4 text-green-600" />
                                                <span className="text-green-600">Sí</span>
                                            </>
                                        ) : (
                                            <>
                                                <X className="h-4 w-4 text-red-600" />
                                                <span className="text-red-600">No</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <span className="font-medium">¿Hermanos en la casa de estudios?</span>
                                    <div className="mt-1 flex items-center gap-2">
                                        {alumno?.if_hermanos ? (
                                            <>
                                                <Check className="h-4 w-4 text-green-600" />
                                                <span className="text-green-600">Sí</span>
                                            </>
                                        ) : (
                                            <>
                                                <X className="h-4 w-4 text-red-600" />
                                                <span className="text-red-600">No</span>
                                            </>
                                        )}
                                    </div>
                                </div>
                                {alumno?.if_hermanos && alumno?.hermanos_comentario && (
                                    <div className="col-span-2">
                                        <span className="font-medium">Comentario sobre hermanos:</span>
                                        <p className="text-muted-foreground">{alumno.hermanos_comentario}</p>
                                    </div>
                                )}
                                {alumno?.comentarios && (
                                    <div className="col-span-2">
                                        <span className="font-medium">Comentarios adicionales:</span>
                                        <p className="text-muted-foreground">{alumno.comentarios}</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Información Familiar */}
                {parientes && parientes.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Users2 className="h-5 w-5" />
                                Información Familiar
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse border border-gray-200 text-sm">
                                    <thead>
                                        <tr className="bg-gray-50">
                                            <th className="border border-gray-200 px-4 py-2 text-left">#</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Apellidos</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Nombres</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Fec. Nac.</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Parentesco</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Estado Civil</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Celular</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">Ocupación</th>
                                            <th className="border border-gray-200 px-4 py-2 text-left">¿Paga Pensión?</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {parientes.map((pariente, index) => (
                                            <tr key={pariente.id} className="hover:bg-gray-50">
                                                <td className="border border-gray-200 px-4 py-2">{index + 1}</td>
                                                <td className="border border-gray-200 px-4 py-2">
                                                    {pariente.ap} {pariente.am}
                                                </td>
                                                <td className="border border-gray-200 px-4 py-2">{pariente.nombres}</td>
                                                <td className="border border-gray-200 px-4 py-2">
                                                    {new Date(pariente.fec_nac).toLocaleDateString()}
                                                </td>
                                                <td className="border border-gray-200 px-4 py-2">{getParentescoLabel(pariente.tipo_parentesco)}</td>
                                                <td className="border border-gray-200 px-4 py-2">{getEstadoCivilLabel(pariente.cod_est_civ)}</td>
                                                <td className="border border-gray-200 px-4 py-2">{pariente.celular}</td>
                                                <td className="border border-gray-200 px-4 py-2">{pariente.ocupacion || '-'}</td>
                                                <td className="border border-gray-200 px-4 py-2 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {pariente.is_paga_pension ? (
                                                            <>
                                                                <Check className="h-4 w-4 text-green-600" />
                                                                <span className="text-green-600">Sí</span>
                                                            </>
                                                        ) : (
                                                            <>
                                                                <X className="h-4 w-4 text-red-600" />
                                                                <span className="text-red-600">No</span>
                                                            </>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
}
