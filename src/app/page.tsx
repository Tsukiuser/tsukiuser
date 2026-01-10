
'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { ProjectCard } from '@/components/project-card';
import { ProjectDetails } from '@/components/project-details';
import { ArrowDown, Github, ArrowUpRight, Atom } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VercelIcon, NextJsIcon, FirebaseIcon, FigmaIcon, AdobeIcon } from '@/components/tech-icons';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

export default function Home() {
  const profilePicRef = useRef<HTMLDivElement>(null);
  const [profilePicTransform, setProfilePicTransform] = useState('');

  const handleProfilePicMove = (clientX: number, clientY: number) => {
    if (!profilePicRef.current) return;

    const rect = profilePicRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -20;
    const rotateY = ((x - centerX) / centerX) * 20;

    setProfilePicTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };
  
  const handleProfilePicEnd = () => {
    setProfilePicTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  };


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
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-16 md:mb-24">
               <div
                ref={profilePicRef}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full transition-transform duration-300 ease-out"
                style={{ transformStyle: 'preserve-3d', transform: profilePicTransform }}
                onMouseMove={(e) => handleProfilePicMove(e.clientX, e.clientY)}
                onMouseLeave={handleProfilePicEnd}
                onTouchMove={(e) => e.touches.length > 0 && handleProfilePicMove(e.touches[0].clientX, e.touches[0].clientY)}
                onTouchEnd={handleProfilePicEnd}
              >
                <Image
                  src="/pp.png"
                  alt="Photo de profil de Tsukiuser"
                  width={128}
                  height={128}
                  className="rounded-full w-full h-full object-cover shadow-2xl"
                />
              </div>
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
                <div
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full transition-transform duration-300 ease-out"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Image
                    src="https://picsum.photos/seed/friend1/128/128"
                    alt="Photo de profil d'un ami développeur"
                    width={128}
                    height={128}
                    className="rounded-full w-full h-full object-cover shadow-2xl"
                  />
                </div>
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
                <div
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full transition-transform duration-300 ease-out"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Image
                    src="https://picsum.photos/seed/friend2/128/128"
                    alt="Photo de profil d'un ami développeur"
                    width={128}
                    height={128}
                    className="rounded-full w-full h-full object-cover shadow-2xl"
                  />
                </div>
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
                      href="https://github.com/"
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
