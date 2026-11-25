'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const FALLBACK_COLORS = [
  '#2563eb',
  '#7c3aed',
  '#db2777',
  '#059669',
  '#d97706',
  '#0891b2',
];

function getFallbackColor(seed: string, offset = 0): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = (Math.abs(hash) + offset) % FALLBACK_COLORS.length;
  return FALLBACK_COLORS[index];
}

interface ProjectCardProps {
  title?: string;
  image1?: string;
  image2?: string;
  isSquare?: boolean;
}

export function ProjectCard({ title, image1, image2, isSquare = false }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [transform, setTransform] = useState('');
  const [img1Error, setImg1Error] = useState(false);
  const [img2Error, setImg2Error] = useState(false);

  const label = title || 'Projet';
  const showImage1 = Boolean(image1) && !img1Error;
  const showImage2 = Boolean(image2) && !img2Error;
  const color1 = getFallbackColor(label, 0);
  const color2 = getFallbackColor(label, 1);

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
    if (e.touches.length > 0) {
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
        'w-full transition-transform duration-300 ease-out flex mx-auto',
        isSquare ? 'max-w-[260px] aspect-square rounded-2xl' : 'max-w-[500px] aspect-[5/3] rounded-lg'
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
      <div className={cn('relative w-full h-full overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)]', isSquare ? 'rounded-2xl' : 'rounded-xl')}>
        {showImage1 ? (
          <Image
            src={image1!}
            alt={`${label} - image 1`}
            layout="fill"
            objectFit="cover"
            onError={() => setImg1Error(true)}
            className={cn(
              'transition-opacity duration-500 ease-in-out',
              isHovered ? 'opacity-0' : 'opacity-100'
            )}
          />
        ) : (
          <div
            aria-label={`${label} - aperçu 1`}
            style={{ backgroundColor: color1 }}
            className={cn(
              'absolute inset-0 transition-opacity duration-500 ease-in-out',
              isHovered ? 'opacity-0' : 'opacity-100'
            )}
          />
        )}
        {showImage2 ? (
          <Image
            src={image2!}
            alt={`${label} - image 2`}
            layout="fill"
            objectFit="cover"
            onError={() => setImg2Error(true)}
            className={cn(
              'transition-opacity duration-500 ease-in-out',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}
          />
        ) : (
          <div
            aria-label={`${label} - aperçu 2`}
            style={{ backgroundColor: color2 }}
            className={cn(
              'absolute inset-0 transition-opacity duration-500 ease-in-out',
              isHovered ? 'opacity-100' : 'opacity-0'
            )}
          />
        )}
      </div>
    </div>
  );
}
