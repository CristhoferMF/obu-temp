import { useEffect, useState } from 'react';

export const USE_PERIODO_KEY = 'sap_codperiodo';

export default function usePeriodo(key: string = USE_PERIODO_KEY, defaultValue: string | undefined = undefined) {
    const [sapCodPeriodo, setSapCodPeriodo] = useState<string | undefined>(() => {
        return localStorage.getItem(key) || defaultValue;
    });

    useEffect(() => {
        if (sapCodPeriodo) {
            localStorage.setItem(key, sapCodPeriodo);
        }
    }, [sapCodPeriodo, key]);

    return {
        sapCodPeriodo,
        setSapCodPeriodo,
    };
}
