import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  /** Subtle 3D tilt-in angle in degrees */
  rotateX?: number;
}

export function Reveal({
  children,
  delay = 0,
  y = 22,
  rotateX = 7,
  className = '',
  style,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, rotateX }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000, transformOrigin: '50% 100%', ...style }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
