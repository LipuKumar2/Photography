// src/hooks/useMousePosition.js
import { useState, useEffect } from 'react';

/**
 * Custom hook to track mouse position
 * @returns {Object} { x, y } - Current mouse coordinates
 */
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const updateMousePosition = (ev) => {
      setMousePosition({ 
        x: ev.clientX, 
        y: ev.clientY 
      });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  return mousePosition;
};

// Enhanced version with normalized coordinates (0-1)
export const useNormalizedMousePosition = () => {
  const [position, setPosition] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const updatePosition = (ev) => {
      const x = ev.clientX / window.innerWidth;
      const y = ev.clientY / window.innerHeight;
      setPosition({ x, y });
    };

    window.addEventListener('mousemove', updatePosition);
    return () => window.removeEventListener('mousemove', updatePosition);
  }, []);

  return position;
};

// Version with element relative coordinates
export const useElementMousePosition = (ref) => {
  const [position, setPosition] = useState({ x: 0, y: 0, isInside: false });

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const updatePosition = (ev) => {
      const rect = element.getBoundingClientRect();
      const x = ev.clientX - rect.left;
      const y = ev.clientY - rect.top;
      const isInside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      
      setPosition({ x, y, isInside });
    };

    element.addEventListener('mousemove', updatePosition);
    element.addEventListener('mouseleave', () => {
      setPosition({ x: 0, y: 0, isInside: false });
    });

    return () => {
      element.removeEventListener('mousemove', updatePosition);
      element.removeEventListener('mouseleave', () => {});
    };
  }, [ref]);

  return position;
};

export default useMousePosition;