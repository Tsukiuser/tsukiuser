
'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

interface AnimatedProfilePicProps {
  src: string;
  alt: string;
}

export function AnimatedProfilePic({ src, alt }: AnimatedProfilePicProps) {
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
        src={src}
        alt={alt}
        width={128}
        height={128}
        className="rounded-full w-full h-full object-cover shadow-2xl"
      />
    </div>
  );
}
