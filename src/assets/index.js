// src/assets/index.js

// ==================== ASSET EXPORTS ====================

// Icons
export * from './icons';

// Fonts
export * from './fonts';

// ==================== IMAGE ASSETS ====================

// Logo assets
export const LOGOS = {
  main: '/images/logo/main-logo.svg',
  white: '/images/logo/logo-white.svg',
  dark: '/images/logo/logo-dark.svg',
  favicon: '/images/logo/favicon.ico',
  icon: '/images/logo/icon.svg'
};

// Background assets
export const BACKGROUNDS = {
  hero: '/images/backgrounds/hero-bg.jpg',
  about: '/images/backgrounds/about-bg.jpg',
  contact: '/images/backgrounds/contact-bg.jpg',
  pattern: '/images/backgrounds/pattern.png',
  noise: '/images/backgrounds/noise.png'
};

// Placeholder assets
export const PLACEHOLDERS = {
  portrait: '/images/placeholders/portrait-placeholder.jpg',
  landscape: '/images/placeholders/landscape-placeholder.jpg',
  square: '/images/placeholders/square-placeholder.jpg',
  avatar: '/images/placeholders/avatar-placeholder.jpg'
};

// ==================== ASSET HELPERS ====================

export const getAssetPath = (path) => {
  return `${process.env.PUBLIC_URL || ''}${path}`;
};

export const getImageUrl = (imageName, category = 'images') => {
  return getAssetPath(`/${category}/${imageName}`);
};

export const getIconUrl = (iconName) => {
  return getAssetPath(`/icons/${iconName}.svg`);
};

export const getFontUrl = (fontName) => {
  return getAssetPath(`/fonts/${fontName}`);
};

// ==================== PRELOAD ASSETS ====================

export const preloadImage = (src) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = reject;
    img.src = src;
  });
};

export const preloadImages = (images) => {
  return Promise.all(images.map(preloadImage));
};

// ==================== OPTIMIZE IMAGES ====================

export const optimizeImage = (url, options = {}) => {
  const { width, height, quality = 80, format = 'webp' } = options;
  
  // If using a CDN that supports image optimization
  if (url.includes('cloudinary.com') || url.includes('images.unsplash.com')) {
    const params = new URLSearchParams();
    if (width) params.append('w', width);
    if (height) params.append('h', height);
    if (quality) params.append('q', quality);
    if (format) params.append('fm', format);
    
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}${params.toString()}`;
  }
  
  return url;
};

// ==================== RESPONSIVE IMAGES ====================

export const getResponsiveImage = (src, sizes = [400, 800, 1200, 1600]) => {
  return {
    src,
    srcSet: sizes.map(size => `${optimizeImage(src, { width: size })} ${size}w`).join(', '),
    sizes: '100vw'
  };
};

// ==================== SVG SPRITE ====================

export const SvgSprite = () => {
  return (
    <div style={{ display: 'none' }}>
      <svg xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Add SVG symbols here for sprite usage */}
          <symbol id="icon-camera" viewBox="0 0 24 24">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
            <circle cx="12" cy="13" r="4" />
          </symbol>
          
          <symbol id="icon-heart" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </symbol>
          
          <symbol id="icon-star" viewBox="0 0 24 24">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </symbol>
        </defs>
      </svg>
    </div>
  );
};

// ==================== USE SVG SPRITE ====================

export const SvgIcon = ({ name, size = 24, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    >
      <use xlinkHref={`#icon-${name}`} />
    </svg>
  );
};

// ==================== EXPORT ALL ====================

export default {
  LOGOS,
  BACKGROUNDS,
  PLACEHOLDERS,
  getAssetPath,
  getImageUrl,
  getIconUrl,
  getFontUrl,
  preloadImage,
  preloadImages,
  optimizeImage,
  getResponsiveImage,
  SvgSprite,
  SvgIcon
};