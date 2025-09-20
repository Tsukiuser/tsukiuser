
import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { ProjectCard } from '@/components/project-card';
import { ProjectDetails } from '@/components/project-details';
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
        <div id="content" className="min-h-screen bg-background relative p-8 md:p-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-16 text-center">Mes Projets</h2>
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <ProjectCard
                  title="StepxRevolution"
                  image1="/stepxrevolution1.png"
                  image2="/stepxrevolution2.png"
                />
              </div>
              <div>
                <ProjectDetails
                  title="StepxRevolution"
                  description="StepX Revolution est une application mobile de compteur de pas qui transforme l'activité physique quotidienne en une aventure de science-fiction gamifiée et monétisable. L'idée n'est pas seulement de suivre les pas, mais de les intégrer dans un univers futuriste où chaque mouvement a de la valeur."
                  technologies={['Next.js', 'Firebase Studio', 'Vercel']}
                  liveUrl="https://stepxrevolution.com"
                />
              </div>
            </div>

            <div className="my-24 h-px w-full bg-border"></div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <ProjectDetails
                  title="Chronopulse"
                  description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi."
                  technologies={['Next.js', 'PWA', 'Always On Display']}
                  liveUrl="https://chronopulse-pi.vercel.app"
                />
              </div>
              <div>
                <ProjectCard
                  title="Chronopulse"
                  image1="/chronopulse1.png"
                  image2="/chronopulse2.png"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
