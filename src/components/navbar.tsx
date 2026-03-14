'use client';

import { useState, useRef, useEffect } from 'react';
import { PeaceHandIcon } from '@/components/icons';
import { cn } from '@/lib/utils';

type ActiveView = 'projets' | 'reseaux';

interface NavbarProps {
  isSticky: boolean;
}

export function Navbar({ isSticky }: NavbarProps) {
    const [activeView, setActiveView] = useState<ActiveView>('projets');
    const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({ left: 0, width: 0 });

    const projectsRef = useRef<HTMLButtonElement>(null);
    const reseauxRef = useRef<HTMLButtonElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const updatePillPosition = () => {
            if (activeView === 'projets' && projectsRef.current) {
                setPillStyle({
                    left: projectsRef.current.offsetLeft,
                    width: projectsRef.current.offsetWidth,
                });
            } else if (activeView === 'reseaux' && reseauxRef.current) {
                setPillStyle({
                    left: reseauxRef.current.offsetLeft,
                    width: reseauxRef.current.offsetWidth,
                });
            }
        };

        // Initial update
        updatePillPosition();
        
        // Update on resize
        window.addEventListener('resize', updatePillPosition);

        // A small timeout can help ensure correct dimensions are read after initial render
        const timeoutId = setTimeout(updatePillPosition, 50);

        return () => {
            window.removeEventListener('resize', updatePillPosition);
            clearTimeout(timeoutId);
        };
    }, [activeView]);

    return (
        <div
            className={cn(
                'transition-all duration-300 w-auto inline-block',
                isSticky
                    ? 'fixed top-6 left-1/2 -translate-x-1/2 z-50'
                    : 'relative'
            )}
        >
            <div className="flex items-center gap-2 bg-card p-1.5 rounded-full shadow-lg border border-border/10">
                <div className="p-2">
                    <PeaceHandIcon className="h-5 w-5 text-foreground" />
                </div>
                <div ref={containerRef} className="relative flex items-center">
                    <div
                        className="absolute h-full top-0 bg-primary text-primary-foreground rounded-md shadow-sm transition-all duration-300 ease-in-out"
                        style={{
                            left: pillStyle.left,
                            width: pillStyle.width,
                        }}
                    />
                    <button
                        ref={projectsRef}
                        onClick={() => setActiveView('projets')}
                        className={cn(
                            'relative z-10 px-5 py-2 rounded-md text-sm font-medium transition-colors',
                            activeView === 'projets'
                                ? 'text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        Projets
                    </button>
                    <button
                        ref={reseauxRef}
                        onClick={() => setActiveView('reseaux')}
                        className={cn(
                            'relative z-10 px-5 py-2 rounded-md text-sm font-medium transition-colors',
                            activeView === 'reseaux'
                                ? 'text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                    >
                        Réseaux
                    </button>
                </div>
            </div>
        </div>
    );
}
