import { AirVent, Drum, HandHeart, Palette, PartyPopper, Square, Users, Volleyball } from 'lucide-react';

export default function getActivityTemplate() {
    return {
        VOLEY: {
            displayName: 'Voley',
            color: 'bg-blue-500',
            location: 'La Once',
            icon: <Volleyball className="h-7 w-7" />,
            image: '/images/actividades/voley.jpg',
            cantidad: 20,
        },
        FUTSAL: {
            displayName: 'Futsal',
            color: 'bg-green-500',
            location: 'La Once',
            icon: <Users className="h-7 w-7" />,
            image: '/images/actividades/futsal.jpg',
            cantidad: 20,
        },
        AJEDREZ: {
            displayName: 'Ajedrez',
            color: 'bg-yellow-500',
            location: 'Patio Principal',
            icon: <Square className="h-7 w-7" />,
            image: '/images/actividades/ajedrez.jpg',
            cantidad: 30,
        },
        JIU_JITSU: {
            displayName: 'Jiu Jitsu',
            color: 'bg-red-500',
            location: 'Sotano',
            icon: <HandHeart className="h-7 w-7" />,
            image: '/images/actividades/jujitsu.jpg',
            cantidad: 20,
        },
        BAILE_ZUMBA: {
            displayName: 'Baile Zumba',
            color: 'bg-pink-500',
            location: 'Sotano',
            icon: <PartyPopper className="h-7 w-7" />,
            image: '/images/actividades/zumba.jpg',
            cantidad: 30,
        },
        PILATES_YOGA: {
            displayName: 'Pilates y Yoga',
            color: 'bg-purple-500',
            location: 'Sotano',
            icon: <AirVent className="h-7 w-7" />,
            image: '/images/actividades/pilates.jpg',
            cantidad: 25,
        },
        PINTURA: {
            displayName: 'Pintura',
            color: 'bg-orange-500',
            location: 'Patio Principal',
            icon: <Palette className="h-7 w-7" />,
            image: '/images/actividades/pintura.jpg',
            cantidad: 30,
        },
        IMPRO_CLOWN: {
            displayName: 'Impro y Clown',
            color: 'bg-indigo-500',
            location: 'Sotano',
            icon: <Users className="h-7 w-7" />,
            image: '/images/actividades/clown.jpg',
            cantidad: 30,
        },
        PERCUSION_CANTO: {
            displayName: 'Percusión y Canto',
            color: 'bg-teal-500',
            location: 'Sotano',
            icon: <Drum className="h-7 w-7" />,
            image: '/images/actividades/canto.jpg',
            cantidad: 30,
        },
    };
}
