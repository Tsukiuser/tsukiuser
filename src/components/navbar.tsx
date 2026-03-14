'use client';

import { useState } from 'react';
import { Feather } from 'lucide-react';
import { cn } from '@/lib/utils';

type ActiveView = 'projets' | 'reseaux';

interface NavbarProps {
  isSticky: boolean;
  isVisible: boolean;
}

export function Navbar({ isSticky, isVisible }: NavbarProps) {
    const [activeView, setActiveView] = useState<ActiveView>('projets');

    return (
        <div
            className={cn(
                'transition-all duration-300 w-auto inline-block',
                isVisible ? 'opacity-100' : 'opacity-0 translate-y-4 pointer-events-none',
                isSticky
                    ? 'fixed top-6 left-1/2 -translate-x-1/2 z-50'
                    : 'relative'
            )}
        >
            <div className="flex items-center gap-1 bg-card p-1.5 rounded-full shadow-lg border border-border/10">
                <div className="p-2">
                    <Feather className="h-5 w-5 text-foreground" />
                </div>
                <button
                    onClick={() => setActiveView('projets')}
                    className={cn(
                        'px-5 py-2 rounded-full text-sm font-medium transition-colors',
                        activeView === 'projets'
                            ? 'bg-primary-foreground text-primary shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                    )}
                >
                    Projets
                </button>
                <button
                    onClick={() => setActiveView('reseaux')}
                    className={cn(
                        'px-5 py-2 rounded-full text-sm font-medium transition-colors',
                        activeView === 'reseaux'
                            ? 'bg-primary-foreground text-primary shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                    )}
                >
                    Réseaux
                </button>
            </div>
        </div>
    );
}
