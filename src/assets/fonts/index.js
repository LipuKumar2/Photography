// src/assets/fonts/index.js

// ==================== FONT FACES ====================

export const fontFaces = `
  /* Playfair Display */
  @font-face {
    font-family: 'Playfair Display';
    src: url('/fonts/playfair-display/PlayfairDisplay-Regular.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Playfair Display';
    src: url('/fonts/playfair-display/PlayfairDisplay-Medium.woff2') format('woff2');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Playfair Display';
    src: url('/fonts/playfair-display/PlayfairDisplay-SemiBold.woff2') format('woff2');
    font-weight: 600;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Playfair Display';
    src: url('/fonts/playfair-display/PlayfairDisplay-Bold.woff2') format('woff2');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Playfair Display';
    src: url('/fonts/playfair-display/PlayfairDisplay-ExtraBold.woff2') format('woff2');
    font-weight: 800;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Playfair Display';
    src: url('/fonts/playfair-display/PlayfairDisplay-Black.woff2') format('woff2');
    font-weight: 900;
    font-style: normal;
    font-display: swap;
  }
  
  /* Inter */
  @font-face {
    font-family: 'Inter';
    src: url('/fonts/inter/Inter-Regular.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Inter';
    src: url('/fonts/inter/Inter-Medium.woff2') format('woff2');
    font-weight: 500;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Inter';
    src: url('/fonts/inter/Inter-SemiBold.woff2') format('woff2');
    font-weight: 600;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Inter';
    src: url('/fonts/inter/Inter-Bold.woff2') format('woff2');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Inter';
    src: url('/fonts/inter/Inter-ExtraBold.woff2') format('woff2');
    font-weight: 800;
    font-style: normal;
    font-display: swap;
  }
  
  @font-face {
    font-family: 'Inter';
    src: url('/fonts/inter/Inter-Black.woff2') format('woff2');
    font-weight: 900;
    font-style: normal;
    font-display: swap;
  }
  
  /* JetBrains Mono (for code, optional) */
  @font-face {
    font-family: 'JetBrains Mono';
    src: url('/fonts/jetbrains-mono/JetBrainsMono-Regular.woff2') format('woff2');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
`;

// ==================== FONT CONFIGURATION ====================

export const FONT_CONFIG = {
  display: {
    family: 'Playfair Display',
    weights: [400, 500, 600, 700, 800, 900],
    fallback: 'serif'
  },
  sans: {
    family: 'Inter',
    weights: [400, 500, 600, 700, 800, 900],
    fallback: 'sans-serif'
  },
  mono: {
    family: 'JetBrains Mono',
    weights: [400],
    fallback: 'monospace'
  }
};

// ==================== FONT UTILITIES ====================

export const getFontFamily = (type = 'sans') => {
  const config = FONT_CONFIG[type];
  return `${config.family}, ${config.fallback}`;
};

export const getFontWeight = (type = 'sans', weight = 'normal') => {
  const weightMap = {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900
  };
  
  return weightMap[weight] || 400;
};

// ==================== PRELOAD FONTS ====================

export const preloadFonts = () => {
  const fonts = [
    { family: 'Playfair Display', weight: '400' },
    { family: 'Playfair Display', weight: '700' },
    { family: 'Inter', weight: '400' },
    { family: 'Inter', weight: '600' },
    { family: 'Inter', weight: '700' }
  ];
  
  fonts.forEach(font => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'font';
    link.type = 'font/woff2';
    link.href = `/fonts/${font.family.toLowerCase().replace(/ /g, '-')}/${font.family.replace(/ /g, '')}-${font.weight === '400' ? 'Regular' : font.weight === '700' ? 'Bold' : 'Medium'}.woff2`;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  });
};

// ==================== EXPORT ====================

export default {
  fontFaces,
  FONT_CONFIG,
  getFontFamily,
  getFontWeight,
  preloadFonts
};