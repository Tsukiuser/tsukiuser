'use client';

import { Button } from '@/components/ui/button';
import { Code } from 'lucide-react';
import { Logo } from '@/components/icons';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';

export function Header() {
  const generatedCode = `// Code generation not implemented yet.
// This would contain the JavaScript for your creation.
const scene = new Scene();
const cube = new Cube({ color: '#89B4C0' });
scene.add(cube);

animate(() => {
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
});
`;

  return (
    <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-background/50 backdrop-blur-sm absolute top-0 left-0 right-0 z-10">
      <div className="flex items-center gap-3">
        <Logo className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline text-primary">
          Pixel Virtuoso
        </h1>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">
            <Code className="mr-2 h-4 w-4" />
            Export Code
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle>Export Code</DialogTitle>
            <DialogDescription>
              Here is the JavaScript code for your canvas creation.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <Textarea
              readOnly
              value={generatedCode}
              className="h-80 font-code bg-muted"
            />
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}
