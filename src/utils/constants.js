// src/utils/constants.js

// ==================== APP CONSTANTS ====================

export const APP_NAME = 'Abhilash Photography';
export const APP_DESCRIPTION = 'Premium cinematic photography services capturing life\'s most beautiful moments';
export const APP_URL = 'https://abhilashphotography.com';
export const APP_EMAIL = 'hello@abhilashphotography.com';
export const APP_PHONE = '+1 (555) 123-4567';
export const APP_ADDRESS = 'New York, NY 10001, USA';

// ==================== BREAKPOINTS ====================

export const BREAKPOINTS = {
  xs: 480,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536
};

// ==================== ANIMATION DURATIONS ====================

export const ANIMATION_DURATIONS = {
  fastest: 0.1,
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
  slowest: 1
};

// ==================== API ENDPOINTS ====================

export const API_ENDPOINTS = {
  CONTACT: '/api/contact',
  BOOKING: '/api/booking',
  NEWSLETTER: '/api/newsletter',
  PORTFOLIO: '/api/portfolio',
  SERVICES: '/api/services',
  TESTIMONIALS: '/api/testimonials'
};

// ==================== PHOTOGRAPHY CATEGORIES ====================

export const PHOTOGRAPHY_CATEGORIES = [
  { id: 'wedding', name: 'Wedding', icon: '💍', description: 'Capture your special day' },
  { id: 'portrait', name: 'Portrait', icon: '👤', description: 'Professional portraits' },
  { id: 'nature', name: 'Nature', icon: '🌿', description: 'Landscape & wildlife' },
  { id: 'street', name: 'Street', icon: '🏙️', description: 'Urban photography' },
  { id: 'events', name: 'Events', icon: '🎉', description: 'Corporate & private events' },
  { id: 'commercial', name: 'Commercial', icon: '💼', description: 'Product & brand photography' },
  { id: 'travel', name: 'Travel', icon: '✈️', description: 'Travel & adventure' },
  { id: 'fine-art', name: 'Fine Art', icon: '🎨', description: 'Artistic photography' }
];

// ==================== SERVICE PACKAGES ====================

export const SERVICE_PACKAGES = {
  portrait: {
    name: 'Portrait Photography',
    price: 1200,
    duration: '2-3 hours',
    features: [
      '2-hour professional session',
      '50+ high-resolution edited photos',
      'Private online gallery',
      'Print release & rights',
      'Professional retouching'
    ]
  },
  wedding: {
    name: 'Wedding Coverage',
    price: 4500,
    duration: 'Full day',
    features: [
      '10+ hours of coverage',
      'Two professional photographers',
      '500+ edited photos',
      'Premium leather album',
      'Same-day previews'
    ]
  },
  commercial: {
    name: 'Commercial Shoot',
    price: 2800,
    duration: '4-6 hours',
    features: [
      'Concept development',
      'Studio or on-location',
      'Product photography',
      'Brand assets package',
      'Commercial rights'
    ]
  },
  premium: {
    name: 'Premium Package',
    price: 6500,
    duration: 'Flexible',
    features: [
      'All-day coverage',
      'Cinematic video highlight',
      'Premium prints & album',
      'Drone photography',
      'Priority delivery'
    ]
  }
};

// ==================== SOCIAL MEDIA ====================

export const SOCIAL_LINKS = [
  { platform: 'Instagram', url: 'https://instagram.com/abhilashphotography', icon: '📷' },
  { platform: 'Facebook', url: 'https://facebook.com/abhilashphotography', icon: '📘' },
  { platform: 'Twitter', url: 'https://twitter.com/abhilashphoto', icon: '🐦' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/abhilashphotography', icon: '🔗' },
  { platform: 'Pinterest', url: 'https://pinterest.com/abhilashphotography', icon: '📌' },
  { platform: 'YouTube', url: 'https://youtube.com/@abhilashphotography', icon: '▶️' }
];

// ==================== FORM VALIDATION ====================

export const VALIDATION_RULES = {
  name: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: /^[a-zA-Z\s'-]+$/
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  phone: {
    pattern: /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{3,4}[-\s\.]?[0-9]{4}$/
  },
  message: {
    required: true,
    minLength: 10,
    maxLength: 1000
  }
};

// ==================== ERROR MESSAGES ====================

export const ERROR_MESSAGES = {
  required: 'This field is required',
  email: 'Please enter a valid email address',
  phone: 'Please enter a valid phone number',
  minLength: (min) => `Minimum ${min} characters required`,
  maxLength: (max) => `Maximum ${max} characters allowed`,
  pattern: 'Invalid format',
  network: 'Network error. Please try again.',
  server: 'Server error. Please try again later.'
};

// ==================== SUCCESS MESSAGES ====================

export const SUCCESS_MESSAGES = {
  contact: 'Message sent successfully! We\'ll get back to you soon.',
  booking: 'Booking request submitted! We\'ll confirm within 24 hours.',
  newsletter: 'Successfully subscribed to newsletter!',
  portfolio: 'Portfolio item added successfully!'
};

// ==================== LOCAL STORAGE KEYS ====================

export const STORAGE_KEYS = {
  theme: 'abhilash_theme',
  accentColor: 'abhilash_accent',
  fontSize: 'abhilash_font_size',
  authToken: 'abhilash_auth_token',
  user: 'abhilash_user',
  cart: 'abhilash_cart',
  favorites: 'abhilash_favorites'
};

// ==================== ROUTES ====================

export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  PORTFOLIO: '/portfolio',
  SERVICES: '/services',
  GALLERY: '/gallery',
  CONTACT: '/contact',
  BLOG: '/blog',
  PRIVACY: '/privacy',
  TERMS: '/terms'
};

// ==================== SEO DEFAULTS ====================

export const SEO_DEFAULTS = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
  image: `${APP_URL}/og-image.jpg`,
  url: APP_URL,
  twitterHandle: '@abhilashphoto',
  siteName: APP_NAME
};

// ==================== IMAGE PLACEHOLDERS ====================

export const PLACEHOLDER_IMAGES = {
  portrait: 'https://via.placeholder.com/800x1000/1a1a1a/D4AF37?text=Portrait',
  landscape: 'https://via.placeholder.com/1200x800/1a1a1a/D4AF37?text=Landscape',
  square: 'https://via.placeholder.com/800x800/1a1a1a/D4AF37?text=Square',
  thumbnail: 'https://via.placeholder.com/400x400/1a1a1a/D4AF37?text=Thumbnail'
};

// ==================== CONFIGURATION ====================

export const CONFIG = {
  imageOptimization: {
    quality: 80,
    formats: ['webp', 'jpg'],
    sizes: [400, 800, 1200, 1600]
  },
  pagination: {
    defaultLimit: 12,
    maxLimit: 100
  },
  cache: {
    ttl: 3600000 // 1 hour in milliseconds
  },
  recaptcha: {
    siteKey: process.env.REACT_APP_RECAPTCHA_SITE_KEY
  }
};

// ==================== EXPORT ALL ====================

export default {
  APP_NAME,
  APP_DESCRIPTION,
  APP_URL,
  APP_EMAIL,
  APP_PHONE,
  APP_ADDRESS,
  BREAKPOINTS,
  ANIMATION_DURATIONS,
  API_ENDPOINTS,
  PHOTOGRAPHY_CATEGORIES,
  SERVICE_PACKAGES,
  SOCIAL_LINKS,
  VALIDATION_RULES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  STORAGE_KEYS,
  ROUTES,
  SEO_DEFAULTS,
  PLACEHOLDER_IMAGES,
  CONFIG
};