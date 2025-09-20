import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { ArrowDown } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative">
      <div className="h-screen flex flex-col items-center justify-center text-center relative">
        <section className="relative z-10 px-4">
          <h1 className="text-5xl font-bold font-headline mb-4">
            Victor Martinez
          </h1>
          <p className="text-xl text-muted-foreground">
            Découvrez mes projets et mes créations.
          </p>
        </section>
        <div className="absolute bottom-10 z-10 animate-bounce">
          <ArrowDown className="h-8 w-8 text-muted-foreground" />
        </div>
        <InteractiveCanvas />
      </div>
      <div id="content" className="min-h-screen bg-background relative z-20">
        {/* Le contenu futur de votre portfolio ira ici */}
      </div>
    </div>
  );
}
