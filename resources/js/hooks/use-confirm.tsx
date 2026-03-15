import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { createContext, useContext, useState } from 'react';

type ConfirmOptions = {
    title: string;
    description?: string;
    size?: 'default' | 'sm';
    onConfirm?: () => void | Promise<void>;
};

type ConfirmContextType = {
    confirm: (options: ConfirmOptions) => void;
};

const ConfirmContext = createContext<ConfirmContextType | null>(null);

export function ConfirmProvider({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState<ConfirmOptions | null>(null);
    const [loading, setLoading] = useState(false);

    const confirm = (opts: ConfirmOptions) => {
        setOptions(opts);
        setOpen(true);
    };

    const handleConfirm = async () => {
        if (!options?.onConfirm) return setOpen(false);

        try {
            setLoading(true);
            await options.onConfirm();
            console.log('Confirmado');
            setOpen(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ConfirmContext.Provider value={{ confirm }}>
            {children}

            <AlertDialog open={open} onOpenChange={setOpen}>
                <AlertDialogContent size={options?.size || 'default'}>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{options?.title}</AlertDialogTitle>
                        {options?.description && <AlertDialogDescription>{options.description}</AlertDialogDescription>}
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={loading}>Cancelar</AlertDialogCancel>
                        <Button onClick={handleConfirm} disabled={loading}>
                            {loading ? 'Procesando...' : 'Confirmar'}
                        </Button>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </ConfirmContext.Provider>
    );
}

export function useConfirm() {
    const ctx = useContext(ConfirmContext);
    if (!ctx) throw new Error('useConfirm must be used inside ConfirmProvider');
    return ctx.confirm;
}
