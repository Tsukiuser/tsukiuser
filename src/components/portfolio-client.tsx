'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { AnimatedProfilePic } from '@/components/animated-profile-pic';
import { InteractiveCanvas } from '@/components/canvas/interactive-canvas';
import { DynamicScrollBackground } from '@/components/dynamic-scroll-bg';
import { ProjectCard } from '@/components/project-card';
import { ProjectDetails } from '@/components/project-details';
import { ArrowDown, Atom, Github, Globe, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { VercelIcon, NextJsIcon, FirebaseIcon, FigmaIcon, AdobeIcon } from '@/components/tech-icons';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Navbar } from '@/components/navbar';
import type { NetworkItem, ProjectItem } from '@/lib/portfolio-data';

type ActiveView = 'projets' | 'reseaux';

const NETWORK_FALLBACK_COLORS = [
  '#db2777',
  '#2563eb',
  '#7c3aed',
  '#059669',
  '#d97706',
  '#0891b2',
];

function renderNetworkIcon(iconName?: string) {
  if (!iconName) {
    return <Globe className="mr-2 h-4 w-4" />;
  }

  const normalized = iconName.trim().toLowerCase();
  if (normalized === 'none' || normalized === 'aucune') {
    return null;
  }

  if (
    iconName.startsWith('/') ||
    iconName.startsWith('http://') ||
    iconName.startsWith('https://')
  ) {
    return (
      <img
        src={iconName}
        alt=""
        className="mr-2 h-4 w-4 object-contain shrink-0"
      />
    );
  }

  switch (normalized) {
    case 'instagram':
      return <Instagram className="mr-2 h-4 w-4" />;
    case 'github':
      return <Github className="mr-2 h-4 w-4" />;
    case 'twitter':
    case 'x':
      return <Twitter className="mr-2 h-4 w-4" />;
    case 'linkedin':
      return <Linkedin className="mr-2 h-4 w-4" />;
    case 'youtube':
      return <Youtube className="mr-2 h-4 w-4" />;
    default:
      return <Globe className="mr-2 h-4 w-4" />;
  }
}

interface PortfolioClientProps {
  projects: ProjectItem[];
  networks: NetworkItem[];
}

export function PortfolioClient({ projects, networks }: PortfolioClientProps) {
  const [isSticky, setIsSticky] = useState(false);
  const [activeView, setActiveView] = useState<ActiveView>('projets');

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
    <div className="overflow-x-clip">
      <InteractiveCanvas />
      <DynamicScrollBackground watchKey={activeView} />
      <Navbar isSticky={isSticky} activeView={activeView as string} setActiveView={(v) => setActiveView(v as ActiveView)} />

      <div className="relative z-10">
        {/* Hero */}
        <section className="relative h-[100dvh] flex flex-col items-center justify-center text-center snap-start snap-always">
          <div className="px-4">
            <h1 className="text-4xl sm:text-5xl font-bold font-headline mb-4">
              Victor Martinez
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground">
              Découvrez mes projets et mes créations.
            </p>
          </div>
          <div className="absolute bottom-8 sm:bottom-10 animate-bounce">
            <ArrowDown className="h-8 w-8 text-muted-foreground" />
          </div>
        </section>

        {/* Profil */}
        <section
          id="content"
          className="min-h-[100dvh] bg-background relative flex items-center justify-center p-4 md:p-16 snap-start snap-always"
        >
          <div className="max-w-6xl w-full mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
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
          </div>
        </section>

        {/* Projets ou Réseaux en plein écran avec snap scroll + fond dynamique flouté */}
        <div
          key={activeView}
          className={
            activeView === 'projets'
              ? 'animate-content-switch-right'
              : 'animate-content-switch-left'
          }
        >
          {activeView === 'projets' &&
            projects.map((project, index) => {
              const isReversed = index % 2 === 1;
              return (
                <section
                  key={`${project.title ?? 'projet'}-${index}`}
                  data-bg-section="true"
                  data-bg-image={project.background ?? ''}
                  className="min-h-[100dvh] w-full flex items-center justify-center px-4 md:px-16 pt-20 pb-10 md:py-24 snap-start snap-always relative"
                >
                  <div className="max-w-6xl w-full mx-auto">
                    <div className="grid md:grid-cols-2 gap-6 md:gap-16 items-center">
                      <div
                        className={
                          isReversed
                            ? 'md:order-last flex justify-center'
                            : 'flex justify-center'
                        }
                      >
                        <ProjectCard
                          title={project.title}
                          image1={project.image1}
                          image2={project.image2}
                        />
                      </div>
                      <div className={isReversed ? 'md:order-first' : undefined}>
                        <ProjectDetails
                          title={project.title}
                          tags={project.tags}
                          description={project.description}
                          technologies={project.technologies}
                          liveUrl={project.liveUrl}
                          buttonLabel={project.buttonLabel}
                        />
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}

          {activeView === 'reseaux' &&
            networks.map((network, index) => {
              const isNamedIcon =
                network.icon &&
                !network.icon.startsWith('/') &&
                !network.icon.startsWith('http://') &&
                !network.icon.startsWith('https://') &&
                !['none', 'aucune'].includes(network.icon.toLowerCase());
              const buttonText =
                network.buttonLabel ||
                (isNamedIcon
                  ? `Accéder à ${network.icon!.charAt(0).toUpperCase() + network.icon!.slice(1)}`
                  : 'Accéder au réseau');
              return (
                <section
                  key={`${network.name ?? 'reseau'}-${index}`}
                  data-bg-section="true"
                  data-bg-image={network.background ?? ''}
                  className="min-h-[100dvh] w-full flex items-center justify-center px-4 md:px-16 pt-20 pb-10 md:py-24 snap-start snap-always relative"
                >
                  <div className="max-w-6xl w-full mx-auto">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                      <AnimatedProfilePic
                        src={network.image}
                        alt={network.name ? `Photo de profil ${network.name}` : 'Photo de profil'}
                        fallbackColor={NETWORK_FALLBACK_COLORS[index % NETWORK_FALLBACK_COLORS.length]}
                      />
                      <div className="text-center md:text-left">
                        {network.name && (
                          <h3 className="text-3xl font-bold drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
                            {network.name}
                          </h3>
                        )}
                        {network.description && (
                          <p className="text-foreground/90 my-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
                            {network.description}
                          </p>
                        )}
                        {network.url ? (
                          <Button asChild className="shadow-xl shadow-black/60">
                            <Link href={network.url} target="_blank">
                              {renderNetworkIcon(network.icon)}
                              {buttonText}
                            </Link>
                          </Button>
                        ) : (
                          <Button variant="secondary" disabled className="shadow-xl shadow-black/60">
                            {renderNetworkIcon(network.icon)}
                            {buttonText}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}
        </div>
      </div>
    </div>
  );
}
