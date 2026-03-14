'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';

interface ProjectDetailsProps {
  title: string;
  tags?: string[];
  description: string;
  technologies: string[];
  liveUrl: string;
  isStopped?: boolean;
}

export function ProjectDetails({
  title,
  tags,
  description,
  technologies,
  liveUrl,
  isStopped,
}: ProjectDetailsProps) {
  return (
    <div className="flex flex-col items-start">
      <h3 className="text-3xl font-bold">{title}</h3>
      <div className="flex flex-wrap gap-2 my-4">
        {tags &&
          tags.map((tag) => (
            <Badge key={tag} variant="default">
              {tag}
            </Badge>
          ))}
        {technologies.map((tech) => (
          <Badge key={tech} variant="secondary">
            {tech}
          </Badge>
        ))}
      </div>
      <p className="text-muted-foreground mb-6 text-left">{description}</p>
      <div className="flex gap-4">
        {isStopped ? (
          <Button variant="secondary" disabled>
            Arrêt du projet
          </Button>
        ) : (
          <Button asChild>
            <Link href={liveUrl} target="_blank">
              Accéder au site <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
