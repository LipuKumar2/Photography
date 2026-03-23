// src/contexts/ThemeContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [accentColor, setAccentColor] = useState('#D4AF37'); // Gold
  const [fontSize, setFontSize] = useState('medium'); // small, medium, large

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const savedAccent = localStorage.getItem('accentColor');
    const savedFontSize = localStorage.getItem('fontSize');

    if (savedTheme !== null) {
      setIsDarkMode(savedTheme === 'dark');
    } else {
      // Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDarkMode(prefersDark);
    }

    if (savedAccent) setAccentColor(savedAccent);
    if (savedFontSize) setFontSize(savedFontSize);
    
    setIsLoading(false);
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (isLoading) return;

    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }

    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode, isLoading]);

  // Apply accent color
  useEffect(() => {
    if (isLoading) return;
    
    document.documentElement.style.setProperty('--color-gold', accentColor);
    localStorage.setItem('accentColor', accentColor);
  }, [accentColor, isLoading]);

  // Apply font size
  useEffect(() => {
    if (isLoading) return;
    
    const fontSizeMap = {
      small: '14px',
      medium: '16px',
      large: '18px'
    };
    
    document.documentElement.style.fontSize = fontSizeMap[fontSize];
    localStorage.setItem('fontSize', fontSize);
  }, [fontSize, isLoading]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const setTheme = (mode) => {
    setIsDarkMode(mode === 'dark');
  };

  const changeAccentColor = (color) => {
    setAccentColor(color);
  };

  const changeFontSize = (size) => {
    setFontSize(size);
  };

  const value = {
    isDarkMode,
    isLoading,
    accentColor,
    fontSize,
    toggleTheme,
    setTheme,
    changeAccentColor,
    changeFontSize,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Theme Toggle Button Component
export const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-full glass-morphism hover:bg-white/10 transition-all duration-300"
      aria-label="Toggle theme"
    >
      <div className="relative w-6 h-6">
        <div className={`absolute inset-0 transition-all duration-300 transform ${isDarkMode ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'}`}>
          ☀️
        </div>
        <div className={`absolute inset-0 transition-all duration-300 transform ${isDarkMode ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'}`}>
          🌙
        </div>
      </div>
    </button>
  );
};

// Font Size Control Component
export const FontSizeControl = () => {
  const { fontSize, changeFontSize } = useTheme();
  
  const sizes = [
    { value: 'small', label: 'A', size: 'text-sm' },
    { value: 'medium', label: 'A', size: 'text-base' },
    { value: 'large', label: 'A', size: 'text-lg' }
  ];

  return (
    <div className="flex gap-2 glass-morphism p-1 rounded-full">
      {sizes.map((size) => (
        <button
          key={size.value}
          onClick={() => changeFontSize(size.value)}
          className={`px-3 py-1 rounded-full transition-all duration-300 ${fontSize === size.value ? 'bg-gold text-black' : 'text-gray-400 hover:text-white'}`}
        >
          <span className={size.size}>{size.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ThemeProvider;