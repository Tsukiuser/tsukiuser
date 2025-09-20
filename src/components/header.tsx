'use client';

import { Logo } from '@/components/icons';

export function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 left-0 right-0 z-10">
      <div className="flex items-center gap-3">
        <Logo className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline text-primary">
          Mon Portfolio
        </h1>
      </div>
    </header>
  );
}
