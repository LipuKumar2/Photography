// src/constants/navLinks.js

// ==================== MAIN NAVIGATION ====================

export const NAV_LINKS = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    icon: '🏠',
    exact: true
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    icon: '👤',
    exact: false
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    path: '/portfolio',
    icon: '📷',
    exact: false
  },
  {
    id: 'services',
    label: 'Services',
    path: '/services',
    icon: '💼',
    exact: false
  },
  {
    id: 'gallery',
    label: 'Gallery',
    path: '/gallery',
    icon: '🎨',
    exact: false
  },
  {
    id: 'testimonials',
    label: 'Testimonials',
    path: '/testimonials',
    icon: '⭐',
    exact: false
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    icon: '📧',
    exact: false
  }
];

// ==================== FOOTER NAVIGATION ====================

export const FOOTER_NAV = {
  explore: [
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Testimonials', path: '/testimonials' },
    { label: 'Blog', path: '/blog' }
  ],
  support: [
    { label: 'FAQ', path: '/faq' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
    { label: 'Contact', path: '/contact' },
    { label: 'Booking Policy', path: '/booking-policy' }
  ],
  social: [
    { label: 'Instagram', path: 'https://instagram.com/abhilashphotography', external: true, icon: 'Instagram' },
    { label: 'Facebook', path: 'https://facebook.com/abhilashphotography', external: true, icon: 'Facebook' },
    { label: 'Twitter', path: 'https://twitter.com/abhilashphoto', external: true, icon: 'Twitter' },
    { label: 'LinkedIn', path: 'https://linkedin.com/in/abhilashphotography', external: true, icon: 'LinkedIn' },
    { label: 'Pinterest', path: 'https://pinterest.com/abhilashphotography', external: true, icon: 'Pinterest' },
    { label: 'YouTube', path: 'https://youtube.com/@abhilashphotography', external: true, icon: 'YouTube' }
  ]
};

// ==================== MOBILE NAVIGATION ====================

export const MOBILE_NAV = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    icon: '🏠'
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    path: '/portfolio',
    icon: '📷'
  },
  {
    id: 'services',
    label: 'Services',
    path: '/services',
    icon: '💼'
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    icon: '📧'
  }
];

// ==================== SECONDARY NAVIGATION ====================

export const SECONDARY_NAV = [
  {
    id: 'blog',
    label: 'Blog',
    path: '/blog',
    icon: '📝'
  },
  {
    id: 'faq',
    label: 'FAQ',
    path: '/faq',
    icon: '❓'
  },
  {
    id: 'press',
    label: 'Press',
    path: '/press',
    icon: '📰'
  },
  {
    id: 'careers',
    label: 'Careers',
    path: '/careers',
    icon: '💼'
  }
];

// ==================== PORTFOLIO SUBNAVIGATION ====================

export const PORTFOLIO_SUBNAV = [
  {
    id: 'all',
    label: 'All Work',
    path: '/portfolio',
    icon: '🎨'
  },
  {
    id: 'wedding',
    label: 'Wedding',
    path: '/portfolio/wedding',
    icon: '💍'
  },
  {
    id: 'portrait',
    label: 'Portrait',
    path: '/portfolio/portrait',
    icon: '👤'
  },
  {
    id: 'nature',
    label: 'Nature',
    path: '/portfolio/nature',
    icon: '🌿'
  },
  {
    id: 'street',
    label: 'Street',
    path: '/portfolio/street',
    icon: '🏙️'
  },
  {
    id: 'events',
    label: 'Events',
    path: '/portfolio/events',
    icon: '🎉'
  }
];

// ==================== UTILITY FUNCTIONS ====================

export const findNavLinkByPath = (path) => {
  return NAV_LINKS.find(link => link.path === path);
};

export const getActiveNavLink = (currentPath) => {
  return NAV_LINKS.find(link => {
    if (link.exact) {
      return link.path === currentPath;
    }
    return currentPath.startsWith(link.path) && link.path !== '/';
  }) || NAV_LINKS[0];
};

export const isExternalLink = (path) => {
  return path.startsWith('http') || path.startsWith('https');
};

// ==================== EXPORT ALL ====================

export default {
  NAV_LINKS,
  FOOTER_NAV,
  MOBILE_NAV,
  SECONDARY_NAV,
  PORTFOLIO_SUBNAV,
  findNavLinkByPath,
  getActiveNavLink,
  isExternalLink
};