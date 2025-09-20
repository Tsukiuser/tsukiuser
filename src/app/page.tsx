import { Header } from '@/components/header';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <section className="text-center my-16">
          <h1 className="text-5xl font-bold font-headline mb-4">Bienvenue sur Mon Portfolio</h1>
          <p className="text-xl text-muted-foreground">
            Découvrez mes projets et mes créations.
          </p>
        </section>
      </main>
    </div>
  );
}
