// src/utils/animations.js
import { Variants } from 'framer-motion';

// ==================== FADE ANIMATIONS ====================

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.5, ease: "easeInOut" }
};

export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -60 },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

export const fadeInDown = {
  initial: { opacity: 0, y: -60 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 60 },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 60 },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

// ==================== SCALE ANIMATIONS ====================

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
  transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }
};

export const scaleUp = {
  initial: { scale: 0.9 },
  animate: { scale: 1 },
  exit: { scale: 0.9 },
  transition: { duration: 0.4, ease: "easeOut" }
};

export const scaleDown = {
  initial: { scale: 1.1 },
  animate: { scale: 1 },
  exit: { scale: 1.1 },
  transition: { duration: 0.4, ease: "easeOut" }
};

// ==================== SLIDE ANIMATIONS ====================

export const slideInUp = {
  initial: { y: '100%' },
  animate: { y: 0 },
  exit: { y: '100%' },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

export const slideInDown = {
  initial: { y: '-100%' },
  animate: { y: 0 },
  exit: { y: '-100%' },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

export const slideInLeft = {
  initial: { x: '-100%' },
  animate: { x: 0 },
  exit: { x: '-100%' },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

export const slideInRight = {
  initial: { x: '100%' },
  animate: { x: 0 },
  exit: { x: '100%' },
  transition: { duration: 0.6, ease: [0.33, 1, 0.68, 1] }
};

// ==================== ROTATE ANIMATIONS ====================

export const rotateIn = {
  initial: { opacity: 0, rotate: -180 },
  animate: { opacity: 1, rotate: 0 },
  exit: { opacity: 0, rotate: 180 },
  transition: { duration: 0.6, ease: "easeOut" }
};

export const flipIn = {
  initial: { opacity: 0, rotateX: -90 },
  animate: { opacity: 1, rotateX: 0 },
  exit: { opacity: 0, rotateX: 90 },
  transition: { duration: 0.6, ease: "easeOut" }
};

// ==================== STAGGER ANIMATIONS ====================

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export const staggerChildren = (staggerTime = 0.1, delayChildren = 0) => ({
  animate: {
    transition: {
      staggerChildren: staggerTime,
      delayChildren
    }
  }
});

// ==================== PAGE TRANSITIONS ====================

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }
};

export const pageSlideTransition = {
  initial: { x: '100%', opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: '-100%', opacity: 0 },
  transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] }
};

// ==================== HOVER ANIMATIONS ====================

export const hoverScale = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: { duration: 0.2 }
};

export const hoverLift = {
  whileHover: { y: -5, boxShadow: '0 20px 40px -12px rgba(0, 0, 0, 0.3)' },
  transition: { duration: 0.2 }
};

export const hoverGlow = {
  whileHover: { 
    boxShadow: '0 0 20px rgba(212, 175, 55, 0.5)',
    borderColor: 'rgba(212, 175, 55, 0.8)'
  },
  transition: { duration: 0.2 }
};

// ==================== LOADING ANIMATIONS ====================

export const loadingPulse = {
  animate: {
    opacity: [0.5, 1, 0.5],
    scale: [0.95, 1, 0.95]
  },
  transition: {
    duration: 1.5,
    repeat: Infinity,
    ease: "easeInOut"
  }
};

export const shimmer = {
  animate: {
    x: ['-100%', '100%']
  },
  transition: {
    duration: 1.5,
    repeat: Infinity,
    ease: "linear"
  }
};

// ==================== TEXT ANIMATIONS ====================

export const textReveal = {
  initial: { y: '100%' },
  animate: { y: 0 },
  transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] }
};

export const letterSpacing = {
  initial: { letterSpacing: '0.5em', opacity: 0 },
  animate: { letterSpacing: '0em', opacity: 1 },
  transition: { duration: 0.8, ease: "easeOut" }
};

// ==================== BACKGROUND ANIMATIONS ====================

export const parallaxScroll = (speed = 0.5) => ({
  initial: { y: 0 },
  animate: { y: `${speed * 100}px` },
  transition: { duration: 0, ease: "linear" }
});

// ==================== CARD ANIMATIONS ====================

export const cardHover = {
  whileHover: { 
    y: -8,
    transition: { duration: 0.2 }
  },
  whileTap: { scale: 0.98 }
};

// ==================== MODAL ANIMATIONS ====================

export const modalOverlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 }
};

export const modalContent = {
  initial: { opacity: 0, scale: 0.9, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.9, y: 20 },
  transition: { duration: 0.3, ease: [0.33, 1, 0.68, 1] }
};

// ==================== GALLERY ANIMATIONS ====================

export const galleryItem = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
  transition: { duration: 0.4 }
};

// ==================== HELPER FUNCTIONS ====================

export const createStaggerVariants = (staggerDelay = 0.1) => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay
    }
  }
});

export const createChildVariants = (direction = 'up', distance = 50) => {
  const variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1 }
  };

  switch (direction) {
    case 'up':
      variants.hidden.y = distance;
      variants.show.y = 0;
      break;
    case 'down':
      variants.hidden.y = -distance;
      variants.show.y = 0;
      break;
    case 'left':
      variants.hidden.x = distance;
      variants.show.x = 0;
      break;
    case 'right':
      variants.hidden.x = -distance;
      variants.show.x = 0;
      break;
    default:
      variants.hidden.y = distance;
      variants.show.y = 0;
  }

  return variants;
};

// ==================== EXPORT ALL ====================

export default {
  fadeIn,
  fadeInUp,
  fadeInDown,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  scaleUp,
  scaleDown,
  slideInUp,
  slideInDown,
  slideInLeft,
  slideInRight,
  rotateIn,
  flipIn,
  staggerContainer,
  staggerChildren,
  pageTransition,
  pageSlideTransition,
  hoverScale,
  hoverLift,
  hoverGlow,
  loadingPulse,
  shimmer,
  textReveal,
  letterSpacing,
  parallaxScroll,
  cardHover,
  modalOverlay,
  modalContent,
  galleryItem,
  createStaggerVariants,
  createChildVariants
};