import 'datatables.net-dt/css/dataTables.dataTables.min.css';
import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import { route as routeFn } from 'ziggy-js';
import { TooltipProvider } from './components/ui/tooltip';
import { initializeTheme } from './hooks/use-appearance';
import { ConfirmProvider } from './hooks/use-confirm';

declare global {
    const route: typeof routeFn;
}

const queryClient = new QueryClient();

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

const pages = import.meta.glob('./pages/**/*.tsx');

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, pages),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <>
                <QueryClientProvider client={queryClient}>
                    <TooltipProvider>
                        <ConfirmProvider>
                            <App {...props} />
                            <Toaster />
                        </ConfirmProvider>
                    </TooltipProvider>
                </QueryClientProvider>
            </>,
        );
    },
    progress: {
        color: 'var(--color-primary)',
    },
});

// This will set light / dark mode on load...
initializeTheme();
