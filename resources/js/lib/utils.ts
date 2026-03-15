import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toSnakeCase(str: string) {
    const wordSpacesLess = str.replace(/[^a-zA-Z0-9]/g, '');
    return wordSpacesLess.replace(/([A-Z])/g, '_$1').toLowerCase();
}
