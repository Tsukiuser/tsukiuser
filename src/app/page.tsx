import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { ArrowDown } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <InteractiveCanvas />
      <div className="relative z-10">
        <div className="h-screen flex flex-col items-center justify-center text-center">
          <section className="px-4">
            <h1 className="text-5xl font-bold font-headline mb-4">
              Victor Martinez
            </h1>
            <p className="text-xl text-muted-foreground">
              Découvrez mes projets et mes créations.
            </p>
          </section>
          <div className="absolute bottom-10 animate-bounce">
            <ArrowDown className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
        <div id="content" className="min-h-screen bg-background relative">
          {/* Le contenu futur de votre portfolio ira ici */}
        </div>
      </div>
    </div>
  );
}
