'use client';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import getActivityTemplate from '@/lib/getActivityTemplate';
import { cn } from '@/lib/utils';
import { MCursoActExt } from '@/types';
import { withServerAlias } from '@/utils/withServerAlias';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { Fragment } from 'react/jsx-runtime';
import { Separator } from '../ui/separator';

interface ActivityCardProps {
    name: string;
    mCursoActExts: MCursoActExt[];
    isSelected: boolean;
    selectedMCursoActExt: number | null;
    onSelect: (mCursoActExtId: number) => void;
}

function formatDate(dateStr?: string): string {
    if (!dateStr || dateStr === 'NULL') return 'Por coordinar';
    const date = new Date(dateStr + 'T05:00:00.000Z'); // Forzar 000
    return date.toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' });
}

function formatTime(time?: string): string {
    if (!time || time === 'NULL') return '-';
    return time.slice(0, 5);
}

const template = getActivityTemplate();

export function ActivityCardSkeleton() {
    return (
        <Card className="border-border hover:border-primary/50">
            <CardContent className="p-6">
                <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-muted text-card">
                        <div className="h-7 w-7 animate-pulse rounded bg-muted-foreground/20" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="h-5 w-24 animate-pulse rounded bg-muted-foreground/20" />
                        <div className="h-4 w-16 animate-pulse rounded bg-muted-foreground/20" />
                    </div>
                </div>
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-pulse rounded bg-muted-foreground/20" />
                        <div className="h-3 w-20 animate-pulse rounded bg-muted-foreground/20" />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-pulse rounded bg-muted-foreground/20" />
                        <div className="h-3 w-24 animate-pulse rounded bg-muted-foreground/20" />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-pulse rounded bg-muted-foreground/20" />
                        <div className="h-3 w-32 animate-pulse rounded bg-muted-foreground/20" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export function ActivityCard({ mCursoActExts, isSelected, selectedMCursoActExt, onSelect, name }: ActivityCardProps) {
    return (
        <Card
            className={cn(
                'relative !gap-0 overflow-hidden !py-0 transition-all duration-300 hover:shadow-lg',
                isSelected ? 'border-primary shadow-lg ring-2 ring-primary' : 'border-border hover:border-primary/50',
            )}
        >
            <img src={withServerAlias(template[name as keyof typeof template]?.image)} alt="Voley" className="h-48 w-full object-cover" />
            {isSelected && <Badge className="absolute top-2 right-2 z-10 bg-primary text-primary-foreground">Seleccionado</Badge>}
            <CardContent className="flex flex-col gap-6 p-6">
                <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-card-foreground">{template[name as keyof typeof template]?.displayName ?? name}</h3>
                    <Separator />
                    <div className="space-y-2 text-sm">
                        {mCursoActExts.length === 1 && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="h-4 w-4 shrink-0" />
                                {mCursoActExts.map((mCursoActExt) => (
                                    <span key={mCursoActExt.id}>
                                        {formatDate(mCursoActExt.fec_ini)} - {formatDate(mCursoActExt.fec_fin)}
                                    </span>
                                ))}
                            </div>
                        )}
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4 shrink-0" />
                            <span>{template[name as keyof typeof template]?.location ?? 'Sin Especificar'}</span>
                        </div>
                    </div>
                    <Separator />
                    {/* Horarios disponibles */}
                    <div className="space-y-2">
                        <p className="flex items-center gap-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                            <Clock className="h-3 w-3" />
                            Selecciona un horario:
                        </p>
                        <div className="grid gap-2">
                            {mCursoActExts.map((mCursoActExt, index) => {
                                const isHorarioSelected = isSelected && selectedMCursoActExt === mCursoActExt.id;
                                return (
                                    <Fragment key={mCursoActExt.id}>
                                        {[mCursoActExt.fec_ini, mCursoActExt.fec_fin].join() !==
                                            [mCursoActExts[index - 1]?.fec_ini, mCursoActExts[index - 1]?.fec_fin].join() && (
                                            <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                                                <Calendar className="h-4 w-4 shrink-0" />
                                                <span key={mCursoActExt.id}>
                                                    {formatDate(mCursoActExt.fec_ini) === formatDate(mCursoActExt.fec_fin) ? (
                                                        formatDate(mCursoActExt.fec_ini)
                                                    ) : (
                                                        <>
                                                            {formatDate(mCursoActExt.fec_ini)} - {formatDate(mCursoActExt.fec_fin)}
                                                        </>
                                                    )}
                                                </span>
                                            </div>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => onSelect(mCursoActExt.id)}
                                            className={cn(
                                                'w-full rounded-lg border p-3 text-left transition-all',
                                                isHorarioSelected
                                                    ? 'border-primary bg-primary text-primary-foreground'
                                                    : 'border-border bg-muted/50 hover:border-primary/50 hover:bg-muted',
                                            )}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-medium">
                                                    {mCursoActExt.hor_ini && mCursoActExt.hor_fin
                                                        ? `${formatTime(mCursoActExt.hor_ini)} - ${formatTime(mCursoActExt.hor_fin)}`
                                                        : 'Por coordinar'}
                                                </span>
                                                <span
                                                    className={cn(
                                                        'flex items-center gap-1 text-xs',
                                                        isHorarioSelected ? 'text-primary-foreground/80' : 'text-muted-foreground',
                                                    )}
                                                >
                                                    <Users className="h-3 w-3" />
                                                    {template[name as keyof typeof template].cantidad ?? 'N/A'}
                                                </span>
                                            </div>
                                        </button>
                                    </Fragment>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
