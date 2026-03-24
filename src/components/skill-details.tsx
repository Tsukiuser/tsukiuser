'use client';

import { Progress } from '@/components/ui/progress';

interface SkillDetailsProps {
  title: string;
  description: string;
  progress: number;
}

export function SkillDetails({ title, description, progress }: SkillDetailsProps) {
  return (
    <div className="flex flex-col items-start w-full">
      <h3 className="text-3xl font-bold mb-4">{title}</h3>
      <p className="text-muted-foreground mb-6 text-left">{description}</p>
      <div className="w-full">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Maîtrise</span>
          <span className="text-sm text-muted-foreground">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </div>
  );
}
