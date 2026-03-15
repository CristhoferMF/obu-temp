import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { CUSTOM_EVENTS } from '@/utils/constants';
import { Link } from '@inertiajs/react';
import { MoreVertical } from 'lucide-react';

export default function AccionesCell({ id, canUpdateEstado = false }: { id: number; canUpdateEstado: boolean }) {
    return (
        <div className="flex w-full items-center gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon" className="mx-auto">
                        <MoreVertical className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-40">
                    <DropdownMenuItem asChild>
                        <Link href={route('solicitudes.show', id)}>Ver solicitud</Link>
                    </DropdownMenuItem>
                    {canUpdateEstado && (
                        <DropdownMenuItem
                            onClick={() => {
                                window.dispatchEvent(new CustomEvent(CUSTOM_EVENTS.UPDATE_ESTADO_DIALOG_SET_ID, { detail: id }));
                            }}
                        >
                            Actualizar estado
                        </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        className="text-red-500 hover:!bg-red-500/5 hover:!text-red-600"
                        onClick={() => {
                            window.dispatchEvent(new CustomEvent(CUSTOM_EVENTS.DELETE_DIALOG_SET_ID, { detail: id }));
                        }}
                    >
                        Eliminar
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
