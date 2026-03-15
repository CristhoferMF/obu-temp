import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function CompletedMessage() {
    return (
        <div className="mx-auto mt-6 w-full max-w-2xl px-4">
            <Card className="border-green-200 bg-green-50">
                <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                    <CardTitle className="text-green-800">¡Ficha Completada Exitosamente!</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                    <p className="mb-4 text-green-700">
                        Tu ficha de ingresante ha sido registrada correctamente. Hemos recibido toda la información proporcionada y quedará guardada
                        en nuestro sistema.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
