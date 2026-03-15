import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Link } from '@inertiajs/react';

export default function Page() {
    return (
        <AppLayout>
            <div className="mx-auto max-w-4xl">
                <div className="mt-10 mb-8 flex items-center justify-center gap-4">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
                            1
                        </div>
                        <span className="text-sm font-medium text-foreground">Seleccionar Actividad</span>
                    </div>
                    <div className="h-0.5 w-12 bg-border" />
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
                            2
                        </div>
                        <span className="text-sm font-medium text-foreground">Datos Personales</span>
                    </div>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Acceso denegado</CardTitle>
                    </CardHeader>
                    <CardContent>No tiene permisos para visualizar esta sección.</CardContent>
                    <CardFooter>
                        <Button asChild>
                            <Link href={route('home')}>Regresar a Inicio</Link>
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </AppLayout>
    );
}
