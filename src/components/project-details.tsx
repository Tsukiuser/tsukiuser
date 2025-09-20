'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight } from 'lucide-react';

interface ProjectDetailsProps {
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  liveUrl: string;
}

export function ProjectDetails({
  title,
  subtitle,
  description,
  technologies,
  liveUrl,
}: ProjectDetailsProps) {
  return (
    <div className="flex flex-col items-start">
      <h3 className="text-3xl font-bold">{title}</h3>
      {subtitle && (
        <p className="text-lg text-muted-foreground mt-1">{subtitle}</p>
      )}
      <div className="flex flex-wrap gap-2 my-4">
        {technologies.map((tech) => (
          <Badge key={tech} variant="secondary">
            {tech}
          </Badge>
        ))}
      </div>
      <p className="text-muted-foreground mb-6 text-left">{description}</p>
      <div className="flex gap-4">
        <Button asChild>
          <Link href={liveUrl} target="_blank">
            Accéder au site <ArrowUpRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
}
