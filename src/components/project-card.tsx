'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  image1: string;
  image2: string;
}

export function ProjectCard({ title, image1, image2 }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10 degrees
    const rotateY = ((x - centerX) / centerX) * 10; // Max rotation 10 degrees

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      ref={cardRef}
      className="w-full max-w-[500px] aspect-[5/3] rounded-lg transition-transform duration-300 ease-out"
      style={{ transformStyle: 'preserve-3d', transform: transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
    >
      <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
        <Image
          src={image1}
          alt={`${title} - image 1`}
          layout="fill"
          objectFit="cover"
          className={cn(
            'transition-opacity duration-500 ease-in-out',
            isHovered ? 'opacity-0' : 'opacity-100'
          )}
        />
        <Image
          src={image2}
          alt={`${title} - image 2`}
          layout="fill"
          objectFit="cover"
          className={cn(
            'transition-opacity duration-500 ease-in-out',
            isHovered ? 'opacity-100' : 'opacity-0'
          )}
        />
      </div>
    </div>
  );
}
