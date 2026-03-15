import { InertiaLinkProps } from '@inertiajs/react';

const base = (import.meta.env.VITE_SERVER_ALIAS || '').replace(/^\/+|\/+$/g, ''); // limpia barras

function withServerAlias<T extends NonNullable<InertiaLinkProps['href']>>(href: T): T {
    if (!base) return href;

    if (typeof href === 'string') {
        // TS infiere automáticamente que T = string
        return `/${base}${href}` as T;
    }

    // TS infiere automáticamente que T = { url: string, ... }
    return {
        ...(href as object),
        url: `/${base}${href.url}`,
    } as T;
}

export { withServerAlias };
