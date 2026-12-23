import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt angle in degrees on each axis */
  maxTilt?: number;
  /** Perspective distance in pixels */
  perspective?: number;
  /** Show subtle cursor-tracking emerald glare */
  glare?: boolean;
  /** Subtle scale lift on hover */
  hoverScale?: number;
}

/**
 * Spring-physics 3D tilt container using GPU-accelerated CSS transforms.
 * Automatically relaxes on touch devices and when prefers-reduced-motion is enabled.
 */
export function Tilt3D({
  children,
  className = '',
  maxTilt = 8,
  perspective = 1100,
  glare = false,
  hoverScale = 1.015,
}: Tilt3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setInteractive(canHover && !reduced);
  }, []);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const hovered = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothHover = useSpring(hovered, { stiffness: 260, damping: 26 });

  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const scale = useTransform(smoothHover, [0, 1], [1, hoverScale]);

  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX} ${glareY}, rgba(34, 197, 94, 0.16), transparent 60%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (!interactive) return;
    hovered.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    hovered.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: `${perspective}px` }}
      className={`relative ${className}`}
    >
      <motion.div
        style={
          interactive
            ? {
                rotateX,
                rotateY,
                scale,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="relative h-full w-full will-change-transform"
      >
        {children}

        {glare && interactive && (
          <motion.div
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: smoothHover,
              transform: 'translateZ(1px)',
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity"
          />
        )}
      </motion.div>
    </div>
  );
}
