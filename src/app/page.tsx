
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
        <div id="content" className="min-h-screen bg-background relative p-4 md:p-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 md:mb-16 text-center">Mes Projets</h2>
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="flex justify-center">
                <ProjectCard
                  title="StepxRevolution"
                  image1="/stepxrevolution1.png"
                  image2="/stepxrevolution2.png"
                />
              </div>
              <div>
                <ProjectDetails
                  title="StepxRevolution"
                  subtitle="Bénévole"
                  description="StepX Revolution est une application mobile de compteur de pas qui transforme l'activité physique quotidienne en une aventure de science-fiction gamifiée et monétisable. L'idée n'est pas seulement de suivre les pas, mais de les intégrer dans un univers futuriste où chaque mouvement a de la valeur."
                  technologies={['Next.js', 'Firebase Studio', 'Vercel']}
                  liveUrl="https://stepxrevolution.com"
                />
              </div>
            </div>

            <div className="my-16 md:my-24 h-px w-full bg-border"></div>

            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="md:order-last flex justify-center">
                <ProjectCard
                  title="Chronopulse"
                  image1="/chronopulse1.png"
                  image2="/chronopulse2.png"
                />
              </div>
              <div className="md:order-first">
                <ProjectDetails
                  title="Chronopulse"
                  subtitle="Hobby"
                  description="ChronoPulse transforme n'importe quel écran en une horloge 'always-on' qui est à la fois une œuvre d'art et un outil fonctionnel. C'est une fusion de design et de technologie, offrant une personnalisation poussée (polices, couleurs, fonds d'écran animés) tout en intégrant des mécanismes intelligents, comme un positionnement dynamique, pour préserver la durée de vie de l'écran. C'est plus qu'une simple horloge ; c'est une expérience visuelle vivante et élégante."
                  technologies={['Next.js', 'PWA', 'Always On Display']}
                  liveUrl="https://chronopulse-pi.vercel.app"
                />
              </div>
            </div>

            <div className="my-16 md:my-24 h-px w-full bg-border"></div>

            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
              <div className="flex justify-center">
                <ProjectCard
                  title="LightAudio"
                  image1="/lightaudio1.png"
                  image2="/lightaudio2.png"
                />
              </div>
              <div>
                <ProjectDetails
                  title="LightAudio"
                  subtitle="Hobby"
                  description="LightAudio est une application web moderne conçue pour redécouvrir et écouter votre bibliothèque musicale locale, directement dans votre navigateur, sans dépendre d'un service de streaming."
                  technologies={['Next.js', 'Audio', 'PWA']}
                  liveUrl="https://tsukiuser.github.io/LightAudio"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
