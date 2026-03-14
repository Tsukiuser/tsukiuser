
'use client';

import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import { AnimatedProfilePic } from '@/components/animated-profile-pic';
import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { ProjectCard } from '@/components/project-card';
import { ProjectDetails } from '@/components/project-details';
import { ArrowDown, Github, Atom, Peace } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VercelIcon, NextJsIcon, FirebaseIcon, FigmaIcon, AdobeIcon } from '@/components/tech-icons';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Navbar } from '@/components/navbar';

export default function Home() {
  const [isSticky, setIsSticky] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const navbarAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const navbarPlaceholder = navbarAnchorRef.current;

    const handleScroll = () => {
      if (navbarPlaceholder) {
        const showThreshold = window.innerHeight * 0.8;
        // The navbar should stick when the top of its placeholder is about to reach the top of the viewport.
        // We subtract the 'top-6' value (1.5rem ≈ 24px) so it sticks at the correct final position.
        const stickyThreshold = navbarPlaceholder.offsetTop - 24; 

        setIsVisible(window.scrollY > showThreshold);
        setIsSticky(window.scrollY > stickyThreshold);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Call on mount to set initial state correctly

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);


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
            
            {/* This div is the placeholder for the navbar. It's used to calculate when the navbar should become sticky and to prevent content jump. */}
            <div ref={navbarAnchorRef} className="h-24 flex items-start justify-center">
                <Navbar isSticky={isSticky} isVisible={isVisible} />
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 md:mb-24">
              <AnimatedProfilePic src="/pp.png" alt="Photo de profil de Tsukiuser" />
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold">tsukiuser</h3>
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
                    href="https://github.com/Tsukiuser"
                    target="_blank"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    Accéder à GitHub
                  </Link>
                </Button>
              </div>
            </div>

            <div className="my-16 md:my-24 h-px w-full bg-border"></div>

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
                  tags={['Bénévole']}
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
                  tags={['Hobby']}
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
                  tags={['Hobby']}
                  description="LightAudio est une application web moderne conçue pour redécouvrir et écouter votre bibliothèque musicale locale, directement dans votre navigateur, sans dépendre d'un service de streaming."
                  technologies={['Next.js', 'Audio', 'PWA']}
                  liveUrl="https://tsukiuser.github.io/LightAudio"
                />
              </div>
            </div>

            <div className="my-24 md:my-32 h-px w-full bg-border"></div>

            <h2 className="text-4xl font-bold mb-16 md:mb-20 text-center">Autres bouffeurs de claviers</h2>

            <div className="mb-16 md:mb-24">
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 md:mb-24">
                <AnimatedProfilePic src="https://picsum.photos/seed/friend1/128/128" alt="Photo de profil de Raphleouf74" />
                <div className="text-center md:text-left">
                  <h3 className="text-3xl font-bold">Raphleouf74</h3>
                  <TooltipProvider>
                    <div className="flex items-center justify-center md:justify-start gap-3 my-3">
                      {/* Add relevant tech icons for your friend here */}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Atom className="h-5 w-5 text-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>React</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipProvider>
                  <Button asChild variant="link" className="text-muted-foreground p-0 h-auto mt-1">
                    <Link
                      href="https://github.com/Raphleouf74/"
                      target="_blank"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Accéder à GitHub
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="mb-16 md:mb-24">
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 md:mb-24">
                <AnimatedProfilePic src="/mysticsaba.jpg" alt="Photo de profil de MysticSaba" />
                <div className="text-center md:text-left">
                  <h3 className="text-3xl font-bold">MysticSaba</h3>
                  <TooltipProvider>
                    <div className="flex items-center justify-center md:justify-start gap-3 my-3">
                      {/* Add relevant tech icons for your friend here */}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Atom className="h-5 w-5 text-foreground" />
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>React</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TooltipProvider>
                  <Button asChild variant="link" className="text-muted-foreground p-0 h-auto mt-1">
                    <Link
                      href="https://github.com/MysticSaba-max"
                      target="_blank"
                    >
                      <Github className="mr-2 h-4 w-4" />
                      Accéder à GitHub
                    </Link>
                  </Button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
