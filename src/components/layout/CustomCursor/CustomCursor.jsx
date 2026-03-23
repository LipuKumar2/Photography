// src/components/layout/CustomCursor/CustomCursor.jsx
import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Smooth spring animation
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      cursorX.set(e.clientX - 12);
      cursorY.set(e.clientY - 12);
      
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    document.body.addEventListener('mouseenter', handleMouseEnter);

    // Check for hoverable elements
    const checkHover = () => {
      const hoverableElements = document.querySelectorAll(
        'a, button, .hover-effect, input, textarea, [role="button"]'
      );
      
      hoverableElements.forEach((el) => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    checkHover();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
      document.body.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, isVisible]);

  // Cursor variants
  const cursorVariants = {
    default: {
      width: 24,
      height: 24,
      backgroundColor: 'rgba(212, 175, 55, 0.5)',
      border: '2px solid rgba(212, 175, 55, 0.8)',
      mixBlendMode: 'difference',
    },
    hover: {
      width: 48,
      height: 48,
      backgroundColor: 'rgba(212, 175, 55, 0.2)',
      border: '2px solid rgba(212, 175, 55, 1)',
      mixBlendMode: 'normal',
    },
    click: {
      width: 20,
      height: 20,
      backgroundColor: 'rgba(212, 175, 55, 0.8)',
      border: '2px solid rgba(212, 175, 55, 1)',
      mixBlendMode: 'difference',
    },
  };

  // Dot variants (inner cursor)
  const dotVariants = {
    default: {
      width: 6,
      height: 6,
      backgroundColor: '#D4AF37',
    },
    hover: {
      width: 12,
      height: 12,
      backgroundColor: '#D4AF37',
    },
    click: {
      width: 4,
      height: 4,
      backgroundColor: '#D4AF37',
    },
  };

  // Determine current variant
  const getCurrentVariant = () => {
    if (isClicking) return 'click';
    if (isHovering) return 'hover';
    return 'default';
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Main Cursor Ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        variants={cursorVariants}
        animate={getCurrentVariant()}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          transition: 'all 0.1s ease',
        }}
      />
      
      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        variants={dotVariants}
        animate={getCurrentVariant()}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          transition: 'all 0.1s ease',
        }}
      />

      {/* Cursor Trail Effect */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998]"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 0.3 : 0.1 }}
        style={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          width: 40,
          height: 40,
          backgroundColor: '#D4AF37',
          filter: 'blur(8px)',
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
};

export default CustomCursor;