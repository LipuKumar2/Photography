// src/hooks/useParallax.js
import { useRef, useEffect } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

/**
 * Custom hook for parallax effects
 * @param {number} speed - Parallax speed (0-1)
 * @param {string} direction - Direction of movement (up, down, left, right)
 * @returns {Object} { ref, y, x, scale }
 */
const useParallax = (speed = 0.5, direction = 'up') => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  let transform;
  switch (direction) {
    case 'up':
      transform = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);
      break;
    case 'down':
      transform = useTransform(scrollYProgress, [0, 1], [0, 100 * speed]);
      break;
    case 'left':
      transform = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);
      break;
    case 'right':
      transform = useTransform(scrollYProgress, [0, 1], [0, 100 * speed]);
      break;
    default:
      transform = useTransform(scrollYProgress, [0, 1], [0, -100 * speed]);
  }

  return { ref, transform };
};

// Version for image parallax (scale effect)
export const useImageParallax = (speed = 0.3) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1 + speed]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -50 * speed]);

  return { ref, scale, y };
};

// Version for text parallax (horizontal movement)
export const useTextParallax = (speed = 0.2) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [-100 * speed, 100 * speed]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return { ref, x, opacity };
};

// Version for background parallax (multiple layers)
export const useLayeredParallax = (layers = 3) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const transforms = [];
  for (let i = 0; i < layers; i++) {
    const speed = (i + 1) * 0.1;
    transforms.push(useTransform(scrollYProgress, [0, 1], [0, -100 * speed]));
  }

  return { ref, transforms };
};

export default useParallax;