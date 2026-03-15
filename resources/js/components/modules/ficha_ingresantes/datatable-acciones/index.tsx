import { Button } from '@/components/ui/button';
import { useConfirm } from '@/hooks/use-confirm';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import axios from 'axios';
import { Edit2, Eye, Mail, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Props {
    id: number;
    isCompleted?: boolean;
}
export default function FichaIngresantesDataTableAcciones({ id, isCompleted = false }: Props) {
    const confirm = useConfirm();

    const onMail = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        confirm({
            title: 'Enviar Notificación',
            description: '¿Estás seguro de enviar la notificación por email?',
            async onConfirm() {
                await axios.post(route('ficha-ingresantes.mail', id));
                toast.success('Se ha enviado la notificación por email.');
                window.dispatchEvent(new CustomEvent('refreshDataTable'));
            },
        });
    };

    const onDelete = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        confirm({
            title: 'Eliminar Ficha Ingresante',
            description: '¿Estás seguro de eliminar la ficha ingresante?',
            async onConfirm() {
                await axios.post(route('ficha-ingresantes.destroy', id), {
                    _method: 'delete',
                });
                toast.success('Se ha eliminado la ficha ingresante.');
                window.dispatchEvent(new CustomEvent('refreshDataTable'));
            },
        });
    };

    return (
        <div className="flex space-x-2">
            <Button
                size="icon"
                variant="outline"
                className={cn({
                    'pointer-events-none opacity-50': !isCompleted,
                })}
                asChild
            >
                <Link href={route('ficha-ingresantes.show', id)}>
                    <Eye className="h-4 w-4" />
                </Link>
            </Button>
            <Button size="icon" variant="outline" asChild onClick={onMail}>
                <Link href={route('ficha-ingresantes.mail', id)} method="post">
                    <Mail className="h-4 w-4" />
                </Link>
            </Button>
            <Button size="icon" variant="outline" asChild>
                <Link href={route('ficha-ingresantes.complete', id)} target="_blank">
                    <Edit2 className="h-4 w-4" />
                </Link>
            </Button>
            <Button size="icon" variant="destructive" asChild onClick={onDelete}>
                <Link href={route('ficha-ingresantes.destroy', id)} method="delete">
                    <Trash2 className="h-4 w-4" />
                </Link>
            </Button>
        </div>
    );
}
