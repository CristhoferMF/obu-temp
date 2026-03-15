import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { SharedData, type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { FileCheck, Grid2X2Check, Home, LayoutGrid, Volleyball } from 'lucide-react';
import AppLogo from './app-logo';

const staticMainNavItems: NavItem[] = [
    {
        title: 'Inicio',
        href: route('home'),
        icon: Home,
        isActive: false,
        prefetch: false,
    },
];
const footerNavItems: NavItem[] = [];

export function AppSidebar() {
    const { url, ...page } = usePage<SharedData>();
    const {
        auth: { can, user },
    } = page.props;

    const mainNavItems: NavItem[] = [
        ...staticMainNavItems,
        {
            title: 'Dashboard',
            href: route('dashboard'),
            icon: LayoutGrid,
            can: can['solicitud']['viewAny'],
        },
        {
            title: 'Beneficios',
            href: route('mcliente_beneficio.index'),
            icon: Grid2X2Check,
            can: can['solicitud']['viewAny'],
        },
        {
            title: 'Solicitudes',
            href: route('solicitudes.index'),
            can: can['solicitud']['viewAny'] || user.is_admin,
            icon: FileCheck,
            sub: [
                { title: 'Nuevo', href: route('solicitudes.create'), preserveState: false, can: user.is_admin },
                { title: 'Estado de solicitudes', href: route('solicitudes.index'), can: can['solicitud']['viewAny'] },
            ],
        },
        {
            title: 'Actividades Extracurriculares',
            href: route('actividades-extracurriculares.create'),
            icon: FileCheck,
            can: user.is_alumno,
        },
        {
            title: 'Beneficios',
            href: route('solicitudes.alumno'),
            icon: FileCheck,
            can: can['solicitud']['viewAnyOwn'],
            sub: [
                { title: 'Renovar', href: route('solicitudes.renovar'), preserveState: false },
                { title: 'Estado de solicitudes', href: route('solicitudes.alumno') },
            ],
        },
        {
            title: 'Candidatos',
            href: route('candidatos.index'),
            icon: FileCheck,
            can: user.is_admin,
            sub: [
                {
                    title: 'Nuevo',
                    href: route('candidatos.create'),
                    can: user.is_admin,
                },
                {
                    title: 'Importar',
                    href: route('candidatos.import'),
                    isActive: route('candidatos.import') === url.split('?')[0],
                    can: user.is_admin && route('candidatos.import') === url.split('?')[0],
                },
                {
                    title: 'Listado de candidatos',
                    href: route('candidatos.index'),
                    can: user.is_admin,
                },
            ],
        },
        {
            title: 'Ficha de Ingresantes',
            href: route('ficha-ingresantes.index'),
            icon: FileCheck,
            can: user.is_admin,
        },
        {
            title: 'Inscripción a Actividades Extracurriculares',
            href: route('inscripcion-actividad-extra.admin'),
            icon: Volleyball,
            can: can['inscripcion_actividad_extra']['viewAny'],
        },
    ]
        .map((item) => ({ ...item, sub: item.sub?.filter((subItem) => subItem.can || subItem.can === undefined) }))
        .filter((item) => item.can || item.can === undefined);

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild className="h-16 text-center active:bg-transparent">
                            <Link href={route('dashboard')} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
