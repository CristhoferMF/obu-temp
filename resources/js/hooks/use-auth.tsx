import { SharedData } from '@/types';
import { usePage } from '@inertiajs/react';

export default function useAuth() {
    const { auth } = usePage<SharedData>().props;

    return { user: auth.user };
}
