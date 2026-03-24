'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  image1: string;
  image2: string;
  isSquare?: boolean;
}

export function ProjectCard({ title, image1, image2, isSquare = false }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [transform, setTransform] = useState('');

  const handleInteractionMove = (clientX: number, clientY: number) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -15; // Max rotation 15 degrees
    const rotateY = ((x - centerX) / centerX) * 15; // Max rotation 15 degrees

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleInteractionMove(e.clientX, e.clientY);
  };
  
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if(e.touches.length > 0) {
      handleInteractionMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleInteractionEnd = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)');
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className={cn(
        "w-full transition-transform duration-300 ease-out flex mx-auto",
        isSquare ? "max-w-[260px] aspect-square rounded-2xl" : "max-w-[500px] aspect-[5/3] rounded-lg"
      )}
      style={{ transformStyle: 'preserve-3d', transform: transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleInteractionEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
      onTouchMove={handleTouchMove}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={handleInteractionEnd}
    >
      <div className={cn("relative w-full h-full overflow-hidden shadow-2xl", isSquare ? "rounded-2xl" : "rounded-xl")}>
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
