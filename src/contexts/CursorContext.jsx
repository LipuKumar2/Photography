// src/contexts/CursorContext.jsx
import React, { createContext, useContext, useState, useEffect, useRef } from 'react';

const CursorContext = createContext();

export const useCursor = () => {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error('useCursor must be used within a CursorProvider');
  }
  return context;
};

export const CursorProvider = ({ children }) => {
  const [cursorType, setCursorType] = useState('default');
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  
  const cursorRef = useRef(null);
  const cursorDotRef = useRef(null);
  const requestRef = useRef();
  const previousTimeRef = useRef();

  // Cursor types
  const cursorTypes = {
    default: {
      width: 24,
      height: 24,
      borderWidth: 2,
      backgroundColor: 'rgba(212, 175, 55, 0.1)',
      borderColor: 'rgba(212, 175, 55, 0.5)'
    },
    hover: {
      width: 48,
      height: 48,
      borderWidth: 2,
      backgroundColor: 'rgba(212, 175, 55, 0.2)',
      borderColor: 'rgba(212, 175, 55, 0.8)'
    },
    click: {
      width: 20,
      height: 20,
      borderWidth: 2,
      backgroundColor: 'rgba(212, 175, 55, 0.5)',
      borderColor: 'rgba(212, 175, 55, 1)'
    },
    text: {
      width: 32,
      height: 32,
      borderWidth: 1,
      backgroundColor: 'rgba(212, 175, 55, 0.2)',
      borderColor: 'rgba(212, 175, 55, 0.6)'
    },
    link: {
      width: 40,
      height: 40,
      borderWidth: 2,
      backgroundColor: 'rgba(212, 175, 55, 0.3)',
      borderColor: 'rgba(212, 175, 55, 0.9)'
    },
    disabled: {
      width: 24,
      height: 24,
      borderWidth: 1,
      backgroundColor: 'rgba(128, 128, 128, 0.2)',
      borderColor: 'rgba(128, 128, 128, 0.5)'
    }
  };

  // Track mouse position
  useEffect(() => {
    const updateMousePosition = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isVisible]);

  // Detect hoverable elements
  useEffect(() => {
    const handleElementHover = (e) => {
      const target = e.target;
      const isHoverable = target.matches('a, button, .hover-effect, input, textarea, [role="button"], .cursor-pointer');
      
      if (isHoverable) {
        setIsHovering(true);
        if (target.matches('a, [role="button"]')) {
          setCursorType('link');
        } else if (target.matches('button')) {
          setCursorType('hover');
        } else if (target.matches('input, textarea')) {
          setCursorType('text');
        } else {
          setCursorType('hover');
        }
      } else {
        setIsHovering(false);
        setCursorType('default');
      }
    };

    const handleElementLeave = () => {
      setIsHovering(false);
      setCursorType('default');
    };

    document.addEventListener('mouseover', handleElementHover);
    document.addEventListener('mouseout', handleElementLeave);

    return () => {
      document.removeEventListener('mouseover', handleElementHover);
      document.removeEventListener('mouseout', handleElementLeave);
    };
  }, []);

  // Update cursor type based on clicking
  useEffect(() => {
    if (isClicking) {
      setCursorType('click');
    } else if (isHovering && cursorType !== 'link' && cursorType !== 'text') {
      setCursorType('hover');
    }
  }, [isClicking, isHovering]);

  // Smooth cursor animation
  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    
    if (!cursor || !cursorDot) return;

    let cursorX = cursorPosition.x;
    let cursorY = cursorPosition.y;
    let dotX = cursorPosition.x;
    let dotY = cursorPosition.y;

    const animate = () => {
      const dx = cursorPosition.x - cursorX;
      const dy = cursorPosition.y - cursorY;
      
      cursorX += dx * 0.2;
      cursorY += dy * 0.2;
      dotX += (cursorPosition.x - dotX) * 0.3;
      dotY += (cursorPosition.y - dotY) * 0.3;
      
      cursor.style.transform = `translate(${cursorX - (cursorTypes[cursorType]?.width / 2 || 12)}px, ${cursorY - (cursorTypes[cursorType]?.height / 2 || 12)}px)`;
      cursorDot.style.transform = `translate(${dotX - 3}px, ${dotY - 3}px)`;
      
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [cursorPosition, cursorType]);

  const setCursor = (type) => {
    setCursorType(type);
  };

  const resetCursor = () => {
    setCursorType('default');
  };

  const value = {
    cursorType,
    cursorPosition,
    isVisible,
    isHovering,
    isClicking,
    setCursor,
    resetCursor,
    cursorStyles: cursorTypes[cursorType]
  };

  return (
    <CursorContext.Provider value={value}>
      {children}
      
      {/* Custom Cursor Elements */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-all duration-100 ease-out"
        style={{
          width: cursorTypes[cursorType]?.width || 24,
          height: cursorTypes[cursorType]?.height || 24,
          border: `${cursorTypes[cursorType]?.borderWidth || 2}px solid ${cursorTypes[cursorType]?.borderColor || 'rgba(212, 175, 55, 0.5)'}`,
          backgroundColor: cursorTypes[cursorType]?.backgroundColor || 'rgba(212, 175, 55, 0.1)',
          opacity: isVisible ? 1 : 0,
          backdropFilter: 'blur(2px)',
          transition: 'width 0.2s, height 0.2s, background-color 0.2s, border-color 0.2s'
        }}
      />
      
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-gold rounded-full pointer-events-none z-[9999] transition-all duration-100"
        style={{
          opacity: isVisible ? 1 : 0,
          boxShadow: '0 0 10px rgba(212, 175, 55, 0.5)'
        }}
      />
      
      {/* Cursor Trail Effect */}
      <CursorTrail />
    </CursorContext.Provider>
  );
};

// Cursor Trail Component
const CursorTrail = () => {
  const [trails, setTrails] = useState([]);
  const { cursorPosition, isVisible } = useCursor();

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setTrails(prev => {
        const newTrail = {
          id: Date.now(),
          x: cursorPosition.x,
          y: cursorPosition.y
        };
        
        const updated = [...prev, newTrail];
        // Keep only last 10 trails
        if (updated.length > 10) {
          return updated.slice(-10);
        }
        return updated;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [cursorPosition, isVisible]);

  // Remove old trails
  useEffect(() => {
    const timeout = setTimeout(() => {
      setTrails(prev => prev.slice(1));
    }, 500);

    return () => clearTimeout(timeout);
  }, [trails]);

  return (
    <>
      {trails.map((trail, index) => (
        <div
          key={trail.id}
          className="fixed top-0 left-0 w-2 h-2 bg-gold/30 rounded-full pointer-events-none z-[9998]"
          style={{
            transform: `translate(${trail.x - 4}px, ${trail.y - 4}px)`,
            opacity: 1 - index / 10,
            transition: 'opacity 0.3s ease-out'
          }}
        />
      ))}
    </>
  );
};

// Custom hook for hover effects
export const useCursorHover = (type = 'hover') => {
  const { setCursor, resetCursor } = useCursor();
  
  const cursorProps = {
    onMouseEnter: () => setCursor(type),
    onMouseLeave: resetCursor
  };
  
  return cursorProps;
};

export default CursorProvider;