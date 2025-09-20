import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <main className="flex-1 flex items-center justify-center container mx-auto px-4">
        <section className="text-center my-16 relative z-10">
          <h1 className="text-5xl font-bold font-headline mb-4">Bienvenue sur Mon Portfolio</h1>
          <p className="text-xl text-muted-foreground">
            Découvrez mes projets et mes créations.
          </p>
        </section>
      </main>
      <InteractiveCanvas />
    </div>
  );
}
