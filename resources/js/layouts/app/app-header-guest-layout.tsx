import { AppContent } from '@/components/app-content';
import AppLogo from '@/components/app-logo';
import { AppShell } from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';
import { Link } from '@inertiajs/react';

interface AppHeaderGuestLayoutProps {
    children: React.ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default function AppHeaderGuestLayout({ children }: AppHeaderGuestLayoutProps) {
    return (
        <AppShell>
            <div>
                <div className="border-b border-sidebar-border/80">
                    <div className="mx-auto flex h-16 items-center px-4 md:max-w-7xl">
                        <Link href={route('dashboard')} prefetch className="flex items-center space-x-2">
                            <Button variant="ghost" className="h-12">
                                <AppLogo />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
            <AppContent>{children}</AppContent>
        </AppShell>
    );
}
