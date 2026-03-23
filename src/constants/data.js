// src/constants/data.js

// ==================== COMPANY INFORMATION ====================

export const COMPANY_INFO = {
  name: 'Abhilash Photography',
  tagline: 'Capturing moments that tell your unique story through a cinematic lens',
  established: 2014,
  founder: 'Abhilash Kumar',
  email: 'hello@abhilashphotography.com',
  phone: '+1 (555) 123-4567',
  phoneFormatted: '+15551234567',
  address: '123 Creative District, New York, NY 10001, USA',
  location: {
    lat: 40.7128,
    lng: -74.0060
  },
  social: {
    instagram: 'https://instagram.com/abhilashphotography',
    facebook: 'https://facebook.com/abhilashphotography',
    twitter: 'https://twitter.com/abhilashphoto',
    linkedin: 'https://linkedin.com/in/abhilashphotography',
    pinterest: 'https://pinterest.com/abhilashphotography',
    youtube: 'https://youtube.com/@abhilashphotography'
  }
};

// ==================== STATISTICS ====================

export const STATS = [
  {
    id: 1,
    value: '10+',
    label: 'Years Experience',
    icon: 'Award',
    description: 'Over a decade of professional photography'
  },
  {
    id: 2,
    value: '500+',
    label: 'Projects Completed',
    icon: 'Camera',
    description: 'Successful photography projects'
  },
  {
    id: 3,
    value: '50+',
    label: 'Awards Won',
    icon: 'Trophy',
    description: 'National & international recognition'
  },
  {
    id: 4,
    value: '1000+',
    label: 'Happy Clients',
    icon: 'Heart',
    description: 'Satisfied clients worldwide'
  }
];

// ==================== SKILLS & EXPERTISE ====================

export const SKILLS = [
  {
    id: 1,
    name: 'Wedding Photography',
    level: 95,
    icon: '💍',
    description: 'Capturing love stories with cinematic elegance'
  },
  {
    id: 2,
    name: 'Portrait Photography',
    level: 98,
    icon: '👤',
    description: 'Revealing personality through the lens'
  },
  {
    id: 3,
    name: 'Commercial Photography',
    level: 90,
    icon: '💼',
    description: 'Creating compelling brand visuals'
  },
  {
    id: 4,
    name: 'Photo Editing & Retouching',
    level: 92,
    icon: '🎨',
    description: 'Professional post-processing expertise'
  },
  {
    id: 5,
    name: 'Video Direction',
    level: 85,
    icon: '🎥',
    description: 'Cinematic storytelling through video'
  },
  {
    id: 6,
    name: 'Drone Photography',
    level: 88,
    icon: '🚁',
    description: 'Stunning aerial perspectives'
  }
];

// ==================== AWARDS & RECOGNITIONS ====================

export const AWARDS = [
  {
    id: 1,
    year: 2023,
    title: 'International Photography Award',
    category: 'Wedding Photography',
    description: 'Gold Winner - Best Wedding Story',
    organization: 'International Photography Association'
  },
  {
    id: 2,
    year: 2022,
    title: 'Wedding Photographer of the Year',
    category: 'Wedding Photography',
    description: 'Recognized for excellence in wedding photography',
    organization: 'Wedding Photography Institute'
  },
  {
    id: 3,
    year: 2022,
    title: 'Featured in Vogue India',
    category: 'Editorial',
    description: 'Editorial spread on contemporary wedding photography',
    organization: 'Vogue India'
  },
  {
    id: 4,
    year: 2021,
    title: 'National Geographic Feature',
    category: 'Travel Photography',
    description: 'Published in "Best of Travel" edition',
    organization: 'National Geographic'
  },
  {
    id: 5,
    year: 2020,
    title: 'Portrait Photographer of the Year',
    category: 'Portrait Photography',
    description: 'Excellence in portrait photography',
    organization: 'Portrait Masters'
  }
];

// ==================== CLIENTS ====================

export const CLIENTS = [
  {
    id: 1,
    name: 'Luxury Weddings Inc.',
    logo: '/images/clients/luxury-weddings.png',
    industry: 'Wedding Planning',
    testimonial: 'Abhilash captured the essence of our luxury events perfectly.'
  },
  {
    id: 2,
    name: 'Fashion Forward',
    logo: '/images/clients/fashion-forward.png',
    industry: 'Fashion',
    testimonial: 'A true artist who understands fashion photography.'
  },
  {
    id: 3,
    name: 'Corporate Elite',
    logo: '/images/clients/corporate-elite.png',
    industry: 'Corporate',
    testimonial: 'Professional, punctual, and incredibly talented.'
  },
  {
    id: 4,
    name: 'Travel Magazine',
    logo: '/images/clients/travel-mag.png',
    industry: 'Media',
    testimonial: 'Stunning travel photography that tells a story.'
  }
];

// ==================== FAQS ====================

export const FAQS = [
  {
    id: 1,
    question: 'How far in advance should I book?',
    answer: 'For weddings, I recommend booking 6-12 months in advance. For portraits and events, 2-3 months is usually sufficient. However, I do accept last-minute bookings subject to availability.'
  },
  {
    id: 2,
    question: 'Do you travel for shoots?',
    answer: 'Yes! I love to travel and capture stories from around the world. Travel expenses are additional and will be quoted based on location and duration.'
  },
  {
    id: 3,
    question: 'How many photos will I receive?',
    answer: 'For a typical session, you can expect 50-100 edited photos per hour of coverage. Weddings typically receive 500-800 fully edited images.'
  },
  {
    id: 4,
    question: 'What is your editing style?',
    answer: 'My style is cinematic and timeless - natural colors with a slight warmth, balanced contrast, and a focus on authentic emotions. I avoid overly trendy filters that may date your photos.'
  },
  {
    id: 5,
    question: 'Do you offer albums and prints?',
    answer: 'Yes! I offer premium leather albums, fine art prints, and canvas gallery wraps. These make beautiful keepsakes and are available as add-ons to any package.'
  },
  {
    id: 6,
    question: 'What is your cancellation policy?',
    answer: 'I require a 50% deposit to secure your date, which is non-refundable. Full payment is due 30 days before the event. Cancellations within 30 days are subject to the full fee.'
  }
];

// ==================== BUSINESS HOURS ====================

export const BUSINESS_HOURS = [
  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM', available: true },
  { day: 'Saturday', hours: '10:00 AM - 4:00 PM', available: true },
  { day: 'Sunday', hours: 'Closed', available: false }
];

// ==================== EQUIPMENT ====================

export const EQUIPMENT = [
  {
    category: 'Cameras',
    items: [
      'Sony A7R V (61MP)',
      'Sony A7 IV (33MP)',
      'Canon EOS R5',
      'Fujifilm GFX 100S'
    ]
  },
  {
    category: 'Lenses',
    items: [
      'Sony 24-70mm f/2.8 GM II',
      'Sony 70-200mm f/2.8 GM II',
      'Sony 85mm f/1.4 GM',
      'Sigma 35mm f/1.4 Art',
      'Sony 14mm f/1.8 GM'
    ]
  },
  {
    category: 'Lighting',
    items: [
      'Profoto D2 Monolights',
      'Godox AD200 Pro',
      'Westcott Ice Light 2',
      'Various LED Panels'
    ]
  },
  {
    category: 'Accessories',
    items: [
      'DJI Mavic 3 Pro (Drone)',
      'DJI Ronin RS3 Pro (Gimbal)',
      'Manfrotto Tripods',
      'Peak Design Bags'
    ]
  }
];

// ==================== TEAM MEMBERS ====================

export const TEAM = [
  {
    id: 1,
    name: 'Abhilash Kumar',
    role: 'Lead Photographer',
    image: '/images/team/abhilash.jpg',
    bio: 'Founder and lead photographer with 10+ years of experience capturing beautiful moments worldwide.',
    social: {
      instagram: 'https://instagram.com/abhilash',
      linkedin: 'https://linkedin.com/in/abhilash'
    }
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Associate Photographer',
    image: '/images/team/priya.jpg',
    bio: 'Specializes in candid moments and emotional storytelling.',
    social: {
      instagram: 'https://instagram.com/priya'
    }
  },
  {
    id: 3,
    name: 'Michael Chen',
    role: 'Videographer',
    image: '/images/team/michael.jpg',
    bio: 'Cinematic video specialist with an eye for detail.',
    social: {
      instagram: 'https://instagram.com/michael'
    }
  },
  {
    id: 4,
    name: 'Sarah Johnson',
    role: 'Photo Editor',
    image: '/images/team/sarah.jpg',
    bio: 'Expert retoucher ensuring every image is perfect.',
    social: {
      instagram: 'https://instagram.com/sarah'
    }
  }
];

// ==================== BLOG POSTS ====================

export const BLOG_POSTS = [
  {
    id: 1,
    title: '10 Tips for Perfect Wedding Photography',
    excerpt: 'Learn the secrets to capturing the perfect wedding moments that will last a lifetime.',
    content: '...',
    image: '/images/blog/wedding-tips.jpg',
    date: '2024-01-15',
    author: 'Abhilash Kumar',
    category: 'Wedding',
    readTime: 5
  },
  {
    id: 2,
    title: 'Mastering Natural Light Portraits',
    excerpt: 'How to use natural light to create stunning portrait photography.',
    content: '...',
    image: '/images/blog/natural-light.jpg',
    date: '2024-01-10',
    author: 'Abhilash Kumar',
    category: 'Portrait',
    readTime: 4
  },
  {
    id: 3,
    title: 'The Art of Street Photography',
    excerpt: 'Capturing authentic moments in urban environments.',
    content: '...',
    image: '/images/blog/street-photography.jpg',
    date: '2024-01-05',
    author: 'Abhilash Kumar',
    category: 'Street',
    readTime: 6
  }
];

// ==================== NEWSLETTER ====================

export const NEWSLETTER_CONFIG = {
  title: 'Subscribe to Our Newsletter',
  description: 'Get photography tips, behind-the-scenes content, and exclusive offers straight to your inbox.',
  buttonText: 'Subscribe',
  placeholder: 'Enter your email address',
  successMessage: 'Thanks for subscribing! Check your inbox for confirmation.',
  errorMessage: 'Something went wrong. Please try again.'
};

// ==================== CONTACT FORM ====================

export const CONTACT_FORM_CONFIG = {
  fields: [
    { name: 'name', label: 'Your Name', type: 'text', required: true, placeholder: 'John Doe' },
    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'hello@example.com' },
    { name: 'phone', label: 'Phone Number', type: 'tel', required: false, placeholder: '+1 (555) 123-4567' },
    { name: 'service', label: 'Service Interested In', type: 'select', required: true, options: ['Wedding', 'Portrait', 'Commercial', 'Event', 'Other'] },
    { name: 'date', label: 'Preferred Date', type: 'date', required: false },
    { name: 'message', label: 'Your Message', type: 'textarea', required: true, rows: 5, placeholder: 'Tell me about your project...' }
  ]
};

// ==================== EXPORT ALL ====================

export default {
  COMPANY_INFO,
  STATS,
  SKILLS,
  AWARDS,
  CLIENTS,
  FAQS,
  BUSINESS_HOURS,
  EQUIPMENT,
  TEAM,
  BLOG_POSTS,
  NEWSLETTER_CONFIG,
  CONTACT_FORM_CONFIG
};