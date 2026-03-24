'use client';

import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { AnimatedProfilePic } from '@/components/animated-profile-pic';
import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { ProjectCard } from '@/components/project-card';
import { ProjectDetails } from '@/components/project-details';
import { SkillDetails } from '@/components/skill-details';
import { ArrowDown, Github, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EvianLogo } from '@/components/evian-logo';
import { VercelIcon, NextJsIcon, FirebaseIcon, FigmaIcon, AdobeIcon } from '@/components/tech-icons';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Navbar } from '@/components/navbar';
import { Atom } from 'lucide-react';

type ActiveView = 'competences' | 'logiciels';

export default function Home() {
  const [isSticky, setIsSticky] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>('competences');

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.5;
      setIsSticky(window.scrollY > threshold);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


  return (
    <div>
      <InteractiveCanvas color={0x00A0E3} />
      <Navbar
        isSticky={isSticky}
        activeView={activeView as string}
        setActiveView={(v) => setActiveView(v as ActiveView)}
        tabs={[
          { id: 'competences', label: 'Compétences' },
          { id: 'logiciels', label: 'Logiciels' }
        ]}
      />
      <div className="relative z-10">
        <div className="h-screen flex flex-col items-center justify-center text-center snap-start">
          <section className="px-4">
            <h1 className="text-5xl font-bold font-headline mb-4 flex flex-col md:flex-row items-center justify-center gap-2">
              <span>Bonjour l'équipe</span>
              <EvianLogo className="h-[1em] w-auto inline-block text-foreground" />
              <span>, je suis Victor Martinez</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-4">
              Prêt à apprendre à vos côtés et à contribuer à vos projets la durée de mon stage.
            </p>
          </section>
          <div className="absolute bottom-10 animate-bounce">
            <ArrowDown className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
        <div id="content" className="min-h-screen bg-background relative p-4 md:p-16 snap-start">
          <div className="max-w-6xl mx-auto">

            <div className="h-24" />

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 md:mb-24">
              <AnimatedProfilePic src="/pp.png" alt="Photo de profil de Victor Martinez" />
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold">Victor Martinez</h3>
                <TooltipProvider>
                  <div className="flex items-center justify-center md:justify-start gap-3 my-3">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <VercelIcon className="h-5 w-5 text-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Vercel</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <NextJsIcon className="h-5 w-5 text-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Next.js</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Atom className="h-5 w-5 text-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>React</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <FirebaseIcon className="h-5 w-5 text-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Firebase Studio</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <FigmaIcon className="h-5 w-5 text-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Figma</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <AdobeIcon className="h-5 w-5 text-foreground" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Adobe Suite</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TooltipProvider>
                <Button asChild>
                  <Link
                    href="https://instagram.com/tsukiuser.design.ae"
                    target="_blank"
                  >
                    <Instagram className="mr-2 h-4 w-4" />
                    Accéder à mon Compte
                  </Link>
                </Button>
              </div>
            </div>

            <div className="my-16 md:my-24 h-px w-full bg-border"></div>

            <div
              key={activeView}
              className={
                activeView === 'competences'
                  ? 'animate-content-switch-right'
                  : 'animate-content-switch-left'
              }
            >
              {activeView === 'competences' && (
                <>
                  <h2 className="text-4xl font-bold mb-12 md:mb-16 text-center">Mes Compétences</h2>
                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="flex justify-center">
                      <ProjectCard
                        title="Création vectorielle"
                        image1="/evian/1.1.png"
                        image2="/evian/1.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div>
                      <SkillDetails
                        title="Création vectorielle"
                        description="Maitrise de la création vectorielle sur Adobe Illustrator et Figma"
                        progress={60}
                      />
                    </div>
                  </div>

                  <div className="my-16 md:my-24 h-px w-full bg-border"></div>

                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="md:order-last flex justify-center">
                      <ProjectCard
                        title="Visuels complexes"
                        image1="/evian/2.1.png"
                        image2="/evian/2.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div className="md:order-first">
                      <SkillDetails
                        title="Visuels complexes"
                        description="Maitrise de la création de visuels complexes en exploitant les outils de differents logiciels"
                        progress={75}
                      />
                    </div>
                  </div>

                  <div className="my-16 md:my-24 h-px w-full bg-border"></div>

                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="flex justify-center">
                      <ProjectCard
                        title="Respect de direction artistique"
                        image1="/evian/3.1.png"
                        image2="/evian/3.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div>
                      <SkillDetails
                        title="Respect de direction artistique"
                        description="Capacité à créer différents designs en respectant une direction artistique prédéfinie"
                        progress={65}
                      />
                    </div>
                  </div>

                  <div className="my-16 md:my-24 h-px w-full bg-border"></div>

                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="md:order-last flex justify-center">
                      <ProjectCard
                        title="Passage de AZERTY à QWERTY"
                        image1="/evian/4.1.png"
                        image2="/evian/4.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div className="md:order-first">
                      <SkillDetails
                        title="Passage de AZERTY à QWERTY"
                        description="Facilité à passer de la disposition clavier AZERTY à QWERTY et inversement"
                        progress={2}
                      />
                    </div>
                  </div>

                  <div className="my-16 md:my-24 h-px w-full bg-border"></div>

                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="flex justify-center">
                      <ProjectCard
                        title="Sens du détail"
                        image1="/evian/5.1.png"
                        image2="/evian/5.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div>
                      <SkillDetails
                        title="Sens du détail"
                        description="Obsession maladive à alligner un élément sur la grille ou à taper la taille des caractères au lieu d'utiliser la molette."
                        progress={99.9}
                      />
                    </div>
                  </div>

                  <div className="my-16 md:my-24 h-px w-full bg-border"></div>

                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="md:order-last flex justify-center">
                      <ProjectCard
                        title="Résolution de problèmes"
                        image1="/evian/6.1.png"
                        image2="/evian/6.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div className="md:order-first">
                      <SkillDetails
                        title="Résolution de problèmes"
                        description="Toujours capable de trouver un chemin equivalent en cas de problèmes."
                        progress={80}
                      />
                    </div>
                  </div>

                  <div className="my-16 md:my-24 h-px w-full bg-border"></div>

                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="flex justify-center">
                      <ProjectCard
                        title="Suivi de tendances"
                        image1="/evian/7.1.png"
                        image2="/evian/7.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div>
                      <SkillDetails
                        title="Suivi de tendances"
                        description="À l'affût constant des nouveautelles tendances visuelles, mode UI/UX et Motion Design."
                        progress={60}
                      />
                    </div>
                  </div>

                  <div className="my-16 md:my-24 h-px w-full bg-border"></div>

                  <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
                    <div className="md:order-last flex justify-center">
                      <ProjectCard
                        title="Ctrl+Z"
                        image1="/evian/8.1.png"
                        image2="/evian/8.2.png"
                        isSquare={true}
                      />
                    </div>
                    <div className="md:order-first">
                      <SkillDetails
                        title="Ctrl+Z"
                        description="Capacité à revenir sur une erreur à une vitesse fulgurante"
                        progress={100}
                      />
                    </div>
                  </div>
                </>
              )}

              {activeView === 'logiciels' && (
                <>
                  <h2 className="text-4xl font-bold mb-16 md:mb-20 text-center">Logiciels Maitrisés</h2>

                  <div className="mb-16 md:mb-24">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                      <AnimatedProfilePic src="https://picsum.photos/seed/instagram/128/128" alt="Photo de profil Instagram" />
                      <div className="text-center md:text-left">
                        <h3 className="text-3xl font-bold">@tsukiuser.design.ae</h3>
                        <p className="text-muted-foreground my-3">
                          Mon compte design et motion design sur Instagram.
                        </p>
                        <Button asChild>
                          <Link
                            href="https://instagram.com/tsukiuser.design.ae"
                            target="_blank"
                          >
                            <Instagram className="mr-2 h-4 w-4" />
                            Accéder à Instagram
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
