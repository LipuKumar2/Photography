// src/hooks/useScrollPosition.js
import { useState, useEffect } from 'react';

/**
 * Custom hook to track scroll position
 * @returns {number} Current scroll position in pixels
 */
const useScrollPosition = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const updatePosition = () => {
      const currentScrollY = window.pageYOffset;
      setScrollPosition(currentScrollY);
      
      // Determine scroll direction
      if (currentScrollY > lastScrollY) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up');
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', updatePosition);
    updatePosition();

    return () => window.removeEventListener('scroll', updatePosition);
  }, [lastScrollY]);

  return { scrollPosition, scrollDirection };
};

// Enhanced version with scroll percentage
export const useScrollPercentage = () => {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const updatePercentage = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.pageYOffset;
      const maxScroll = documentHeight - windowHeight;
      const scrollPercent = (scrollTop / maxScroll) * 100;
      setPercentage(scrollPercent);
    };

    window.addEventListener('scroll', updatePercentage);
    updatePercentage();

    return () => window.removeEventListener('scroll', updatePercentage);
  }, []);

  return percentage;
};

// Version that triggers at specific scroll positions
export const useScrollTrigger = (threshold = 100, once = false) => {
  const [triggered, setTriggered] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const checkTrigger = () => {
      const scrollY = window.pageYOffset;
      const isTriggered = scrollY >= threshold;
      
      if (once && !hasTriggered && isTriggered) {
        setTriggered(true);
        setHasTriggered(true);
      } else if (!once) {
        setTriggered(isTriggered);
      }
    };

    window.addEventListener('scroll', checkTrigger);
    checkTrigger();

    return () => window.removeEventListener('scroll', checkTrigger);
  }, [threshold, once, hasTriggered]);

  return triggered;
};

export default useScrollPosition;