'use client';

import { useRef, useLayoutEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { TsukiuserLogoIcon } from '@/components/icons';

export type TabItem = { id: string; label: string };

const defaultTabs: TabItem[] = [
  { id: 'projets', label: 'Projets' },
  { id: 'reseaux', label: 'Réseaux' },
];

interface NavbarProps {
  isSticky: boolean;
  activeView: string;
  setActiveView: (view: string) => void;
  tabs?: TabItem[];
}

export function Navbar({ isSticky, activeView, setActiveView, tabs = defaultTabs }: NavbarProps) {
  const [pillStyle, setPillStyle] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const buttonsContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const updatePillPosition = () => {
      const activeIndex = tabs.findIndex((t) => t.id === activeView);
      const activeRef = activeIndex !== -1 ? tabRefs.current[activeIndex] : null;
      if (activeRef && buttonsContainerRef.current) {
        setPillStyle({
          left: activeRef.offsetLeft,
          width: activeRef.offsetWidth,
        });
      }
    };

    updatePillPosition();

    window.addEventListener('resize', updatePillPosition);

    const observer = new ResizeObserver(updatePillPosition);
    if (buttonsContainerRef.current) {
      observer.observe(buttonsContainerRef.current);
    }

    return () => {
      window.removeEventListener('resize', updatePillPosition);
      observer.disconnect();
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
      <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm p-1.5 rounded-xl shadow-lg border border-border/10">
        <div className="h-8 w-8 flex items-center justify-center">
          <TsukiuserLogoIcon className="h-6 w-auto text-foreground" />
        </div>
        <div
          ref={buttonsContainerRef}
          className={cn(
            'relative flex items-center justify-center overflow-hidden transition-[max-width] duration-500 ease-in-out',
            isSticky ? 'max-w-[350px]' : 'max-w-0'
          )}
        >
          <div
            className="absolute h-full top-0 bg-primary rounded-md shadow-sm transition-all duration-300 ease-in-out"
            style={{
              ...pillStyle,
              opacity: isSticky ? 1 : 0,
              transitionProperty: 'left, width, opacity',
            }}
          />
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(el) => { tabRefs.current[index] = el; }}
              onClick={() => setActiveView(tab.id)}
              className={cn(
                'relative z-10 px-5 h-8 flex items-center rounded-md text-sm font-medium transition-colors whitespace-nowrap',
                activeView === tab.id
                  ? 'text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
