// src/constants/servicesData.js

// ==================== SERVICE PACKAGES ====================

export const SERVICE_PACKAGES = [
  {
    id: 1,
    name: 'Portrait Photography',
    slug: 'portrait',
    price: 1200,
    duration: '2-3 hours',
    icon: 'Camera',
    description: 'Professional portrait sessions that capture your unique personality and style.',
    longDescription: 'Whether it\'s for personal branding, family portraits, or creative editorial work, I create images that reflect your authentic self. Each session is tailored to your vision, with careful attention to lighting, composition, and mood.',
    features: [
      '2-hour professional session',
      '50+ high-resolution edited photos',
      'Private online gallery',
      'Print release & rights',
      'Professional retouching',
      'Location scouting',
      'Wardrobe consultation',
      'Pre-shoot planning call'
    ],
    popular: false,
    color: 'gold',
    includes: [
      'Professional photography',
      'Expert editing & retouching',
      'High-resolution digital files',
      'Online gallery with sharing options',
      'Print rights'
    ],
    addons: [
      { name: 'Additional hour', price: 200 },
      { name: 'Professional hair & makeup', price: 300 },
      { name: 'Premium print package', price: 500 }
    ]
  },
  {
    id: 2,
    name: 'Wedding Coverage',
    slug: 'wedding',
    price: 4500,
    duration: 'Full day',
    icon: 'Heart',
    description: 'Complete wedding day coverage with cinematic storytelling.',
    longDescription: 'Your wedding day is one of the most important days of your life. I document every moment with discretion and artistry, creating a visual narrative that you\'ll cherish for generations. From getting ready to the last dance, I capture the emotions, details, and joy of your celebration.',
    features: [
      '10+ hours of coverage',
      'Two professional photographers',
      '500+ edited photos',
      'Premium leather album',
      'Same-day previews',
      'Engagement session included',
      'Online gallery',
      'Wedding planning consultation'
    ],
    popular: true,
    color: 'gold',
    includes: [
      'Lead photographer + second shooter',
      'Full day coverage (10+ hours)',
      'Engagement photo session',
      'Premium wedding album',
      'Digital gallery with download',
      'Sneak peek within 48 hours'
    ],
    addons: [
      { name: 'Additional photographer', price: 800 },
      { name: 'Wedding album upgrade', price: 500 },
      { name: 'Same-day edit video', price: 1000 }
    ]
  },
  {
    id: 3,
    name: 'Commercial Shoot',
    slug: 'commercial',
    price: 2800,
    duration: '4-6 hours',
    icon: 'Briefcase',
    description: 'Professional commercial photography for brands and businesses.',
    longDescription: 'Elevate your brand with stunning commercial photography. Whether you need product shots, corporate headshots, or lifestyle imagery, I create visuals that tell your brand story and connect with your audience.',
    features: [
      'Concept development',
      'Studio or on-location',
      'Product photography',
      'Brand assets package',
      'Commercial rights',
      'Fast turnaround',
      'Professional lighting setup',
      'Art direction'
    ],
    popular: false,
    color: 'gold',
    includes: [
      '4-6 hours of shooting',
      'Art direction & styling',
      'Post-production editing',
      'Commercial usage rights',
      'Digital delivery',
      'Priority editing queue'
    ],
    addons: [
      { name: 'Video content', price: 1500 },
      { name: 'Extended licensing', price: 1000 },
      { name: 'Rush delivery', price: 500 }
    ]
  },
  {
    id: 4,
    name: 'Premium Package',
    slug: 'premium',
    price: 6500,
    duration: 'Flexible',
    icon: 'Star',
    description: 'The ultimate experience combining photography and videography.',
    longDescription: 'For those who want the complete visual storytelling experience, the premium package offers both photography and videography services. Perfect for luxury weddings, corporate events, or special projects that deserve the highest level of attention.',
    features: [
      'All-day coverage',
      'Cinematic video highlight',
      'Premium prints & album',
      'Drone photography',
      'Same-day edits',
      'Priority delivery',
      'Second photographer',
      'Videographer team'
    ],
    popular: false,
    color: 'gold',
    includes: [
      'Full photo + video coverage',
      '5-7 minute cinematic film',
      'Full-length documentary edit',
      'Premium leather album',
      'Drone footage',
      'Same-day social media edits'
    ],
    addons: [
      { name: 'Extra videographer', price: 800 },
      { name: 'Extended coverage', price: 500 },
      { name: 'Custom album design', price: 600 }
    ]
  }
];

// ==================== A LA CARTE SERVICES ====================

export const ALA_CARTE_SERVICES = [
  {
    id: 1,
    name: 'Engagement Session',
    price: 800,
    duration: '2 hours',
    description: 'Capture your love story before the big day',
    icon: 'Heart'
  },
  {
    id: 2,
    name: 'Bridal Portraits',
    price: 600,
    duration: '2 hours',
    description: 'Stunning portraits of the bride',
    icon: 'Camera'
  },
  {
    id: 3,
    name: 'Rehearsal Dinner',
    price: 1000,
    duration: '3 hours',
    description: 'Document the pre-wedding celebrations',
    icon: 'Calendar'
  },
  {
    id: 4,
    name: 'Day After Session',
    price: 700,
    duration: '2 hours',
    description: 'Relaxed portraits the day after',
    icon: 'Sun'
  },
  {
    id: 5,
    name: 'Trash the Dress',
    price: 500,
    duration: '2 hours',
    description: 'Adventurous post-wedding session',
    icon: 'Water'
  }
];

// ==================== PRINT PRODUCTS ====================

export const PRINT_PRODUCTS = [
  {
    id: 1,
    name: 'Premium Leather Album',
    price: 800,
    description: 'Handcrafted leather album with archival quality prints',
    options: [
      { size: '10x10', price: 800 },
      { size: '12x12', price: 1000 },
      { size: '14x14', price: 1200 }
    ]
  },
  {
    id: 2,
    name: 'Fine Art Prints',
    price: 150,
    description: 'Archival quality prints on premium paper',
    options: [
      { size: '8x10', price: 150 },
      { size: '11x14', price: 250 },
      { size: '16x20', price: 400 },
      { size: '20x30', price: 600 }
    ]
  },
  {
    id: 3,
    name: 'Canvas Gallery Wrap',
    price: 300,
    description: 'Museum quality canvas stretched on wooden frame',
    options: [
      { size: '16x20', price: 300 },
      { size: '20x24', price: 450 },
      { size: '24x36', price: 600 }
    ]
  },
  {
    id: 4,
    name: 'Acrylic Prints',
    price: 500,
    description: 'Modern face-mount acrylic for stunning depth',
    options: [
      { size: '16x20', price: 500 },
      { size: '20x24', price: 700 },
      { size: '24x36', price: 900 }
    ]
  }
];

// ==================== SERVICE FAQS ====================

export const SERVICE_FAQS = [
  {
    question: 'How long does it take to receive my photos?',
    answer: 'Wedding galleries are delivered within 4-6 weeks. Portrait sessions within 2-3 weeks. Commercial projects timeline varies based on scope.'
  },
  {
    question: 'Do you offer payment plans?',
    answer: 'Yes! I offer flexible payment plans with 50% deposit to book and remaining balance due 30 days before the session.'
  },
  {
    question: 'What is your travel policy?',
    answer: 'I travel worldwide! Travel fees vary by location. Destination weddings include reduced rates for my travel.'
  },
  {
    question: 'Can I customize a package?',
    answer: 'Absolutely! All packages can be customized to fit your specific needs. Contact me for a personalized quote.'
  }
];

// ==================== GETTER FUNCTIONS ====================

export const getPackageById = (id) => {
  return SERVICE_PACKAGES.find(pkg => pkg.id === id);
};

export const getPackageBySlug = (slug) => {
  return SERVICE_PACKAGES.find(pkg => pkg.slug === slug);
};

export const getPopularPackages = () => {
  return SERVICE_PACKAGES.filter(pkg => pkg.popular);
};

// ==================== EXPORT ALL ====================

export default {
  SERVICE_PACKAGES,
  ALA_CARTE_SERVICES,
  PRINT_PRODUCTS,
  SERVICE_FAQS,
  getPackageById,
  getPackageBySlug,
  getPopularPackages
};