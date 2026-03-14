'use client';

import { useRef, useLayoutEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { TsukiuserLogoIcon } from '@/components/icons';

type ActiveView = 'projets' | 'reseaux';

interface NavbarProps {
  isSticky: boolean;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
}

export function Navbar({ isSticky, activeView, setActiveView }: NavbarProps) {
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({ left: 0, width: 0 });
  const projectsRef = useRef<HTMLButtonElement>(null);
  const reseauxRef = useRef<HTMLButtonElement>(null);
  const buttonsContainerRef = useRef<HTMLDivElement>(null);

  // useLayoutEffect runs synchronously after DOM mutations but before the browser paints.
  // This is crucial for measuring DOM elements (like a button's position) immediately after they are rendered
  // to prevent animation glitches, like the pill sliding from an incorrect initial position.
  useLayoutEffect(() => {
    const updatePillPosition = () => {
      const activeRef = activeView === 'projets' ? projectsRef.current : reseauxRef.current;
      if (activeRef && buttonsContainerRef.current) {
        setPillStyle({
          left: activeRef.offsetLeft,
          width: activeRef.offsetWidth,
        });
      }
    };

    if (isSticky) {
      updatePillPosition();
    }
    
    window.addEventListener('resize', updatePillPosition);
    
    return () => {
      window.removeEventListener('resize', updatePillPosition);
    };
  }, [activeView, isSticky]);

  return (
    <div
      className={cn(
        'fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-in-out',
        isSticky
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 -translate-y-10 pointer-events-none'
      )}
    >
      <div className="flex items-center bg-card/80 backdrop-blur-sm p-1.5 rounded-xl shadow-lg border border-border/10">
        <div className="p-1.5">
           <TsukiuserLogoIcon className="h-6 w-auto text-foreground" />
        </div>
        <div
          ref={buttonsContainerRef}
          className={cn(
            'relative flex items-center justify-center overflow-hidden transition-[max-width] duration-500 ease-in-out',
            isSticky ? 'max-w-[212px]' : 'max-w-0'
          )}
        >
          <div
            className="absolute h-full top-0 bg-primary rounded-md shadow-sm transition-all duration-300 ease-in-out"
            style={{ ...pillStyle }}
          />
          <button
            ref={projectsRef}
            onClick={() => setActiveView('projets')}
            className={cn(
              'relative z-10 px-5 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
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
              'relative z-10 px-5 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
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
