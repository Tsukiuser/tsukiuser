'use client';

import { useEffect, useRef } from 'react';

interface DynamicScrollBackgroundProps {
  watchKey: string;
  blurIntensity?: number;
  bgScale?: number;
}

export function DynamicScrollBackground({
  watchKey,
  blurIntensity = 50,
  bgScale = 1.6,
}: DynamicScrollBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const blurOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const blurOverlay = blurOverlayRef.current;
    if (!container || !blurOverlay) return;

    // Remove previously created layers
    const existingLayers = container.querySelectorAll('.dynamic-bg-layer');
    existingLayers.forEach((el) => el.remove());

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-bg-section]')
    );
    if (sections.length === 0) {
      blurOverlay.style.clipPath = 'inset(100% 0% 0% 0%)';
      return;
    }

    const layers: HTMLDivElement[] = [];

    sections.forEach((section, index) => {
      const imgUrl = section.getAttribute('data-bg-image');
      const layer = document.createElement('div');
      layer.className = 'dynamic-bg-layer';
      layer.style.position = 'absolute';
      layer.style.inset = '0';
      layer.style.width = '100%';
      layer.style.height = '100%';
      layer.style.backgroundSize = 'cover';
      layer.style.backgroundPosition = 'center';
      layer.style.backgroundRepeat = 'no-repeat';
      layer.style.transform = `scale(${bgScale})`;
      layer.style.willChange = 'clip-path';
      layer.style.zIndex = String(index + 1);
      layer.style.clipPath = 'inset(100% 0% 0% 0%)';

      if (imgUrl) {
        layer.style.backgroundImage = `url('${imgUrl}')`;
      } else {
        layer.style.backgroundColor = 'hsl(var(--background))';
      }

      container.appendChild(layer);
      layers.push(layer);
    });

    let rafId: number | null = null;

    const updateClipPaths = () => {
      rafId = null;
      const viewportHeight = window.innerHeight || 1;

      for (let i = 0; i < sections.length; i++) {
        const rect = sections[i].getBoundingClientRect();
        let progress = 1 - rect.top / viewportHeight;
        progress = Math.max(0, Math.min(1, progress));
        const insetTop = (1 - progress) * 100;
        layers[i].style.clipPath = `inset(${insetTop}% 0% 0% 0%)`;

        if (i === 0) {
          blurOverlay.style.clipPath = `inset(${insetTop}% 0% 0% 0%)`;
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateClipPaths);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    updateClipPaths();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      layers.forEach((layer) => layer.remove());
    };
  }, [watchKey, bgScale]);

  return (
    <div
      ref={containerRef}
      id="dynamic-bg-container"
      className="fixed inset-0 w-full h-[100dvh] z-[5] overflow-hidden pointer-events-none"
    >
      <div
        ref={blurOverlayRef}
        id="dynamic-bg-blur-overlay"
        style={{
          position: 'absolute',
          inset: '-100px',
          backdropFilter: `blur(${blurIntensity}px)`,
          WebkitBackdropFilter: `blur(${blurIntensity}px)`,
          backgroundColor: 'rgba(0, 0, 0, 0.25)',
          zIndex: 999,
          clipPath: 'inset(100% 0% 0% 0%)',
          willChange: 'clip-path',
        }}
      />
    </div>
  );
}
