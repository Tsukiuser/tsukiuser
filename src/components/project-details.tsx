'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';

interface ProjectDetailsProps {
  title?: string;
  tags?: string[];
  description?: string;
  technologies?: string[];
  liveUrl?: string;
  isStopped?: boolean;
}

export function ProjectDetails({
  title,
  tags = [],
  description,
  technologies = [],
  liveUrl,
  isStopped,
}: ProjectDetailsProps) {
  const hasBadges = tags.length > 0 || technologies.length > 0;

  return (
    <div className="flex flex-col items-start">
      {title && (
        <h3 className="text-2xl sm:text-3xl font-bold drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
          {title}
        </h3>
      )}
      {hasBadges && (
        <div className="flex flex-wrap gap-2 my-3 md:my-4">
          {tags.map((tag) => (
            <Badge key={tag} variant="default" className="shadow-lg shadow-black/60">
              {tag}
            </Badge>
          ))}
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="shadow-lg shadow-black/60">
              {tech}
            </Badge>
          ))}
        </div>
      )}
      {description && (
        <p className="text-sm sm:text-base text-foreground/90 mb-5 md:mb-6 text-left drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
          {description}
        </p>
      )}
      <div className="flex gap-4">
        {isStopped ? (
          <Button variant="secondary" disabled className="shadow-xl shadow-black/60">
            Arrêt du projet
          </Button>
        ) : !liveUrl ? (
          <Button variant="secondary" disabled className="shadow-xl shadow-black/60">
            Accéder au site <ArrowUpRight className="ml-2 h-4 w-4" />
          </Button>
        ) : (
          <Button asChild className="shadow-xl shadow-black/60">
            <Link href={liveUrl} target="_blank">
              Accéder au site <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
