// src/constants/portfolioData.js

// ==================== PORTFOLIO CATEGORIES ====================

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', name: 'All', slug: 'all', icon: '🎨', count: 0 },
  { id: 'wedding', name: 'Wedding', slug: 'wedding', icon: '💍', description: 'Romantic wedding moments' },
  { id: 'portrait', name: 'Portrait', slug: 'portrait', icon: '👤', description: 'Stunning portrait photography' },
  { id: 'nature', name: 'Nature', slug: 'nature', icon: '🌿', description: 'Landscape & wildlife' },
  { id: 'street', name: 'Street', slug: 'street', icon: '🏙️', description: 'Urban life captured' },
  { id: 'events', name: 'Events', slug: 'events', icon: '🎉', description: 'Corporate & private events' },
  { id: 'travel', name: 'Travel', slug: 'travel', icon: '✈️', description: 'Adventure & exploration' },
  { id: 'commercial', name: 'Commercial', slug: 'commercial', icon: '💼', description: 'Brand & product photography' }
];

// ==================== PORTFOLIO IMAGES ====================

export const PORTFOLIO_IMAGES = [
  // Wedding Category
  {
    id: 1,
    title: 'Golden Hour Romance',
    category: 'wedding',
    url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400',
    caption: 'A magical sunset wedding in Santorini',
    location: 'Santorini, Greece',
    year: 2024,
    likes: 245,
    views: 1234,
    featured: true,
    tags: ['wedding', 'sunset', 'romance']
  },
  {
    id: 2,
    title: 'Beach Wedding Bliss',
    category: 'wedding',
    url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=400',
    caption: 'Intimate beach ceremony in Bali',
    location: 'Bali, Indonesia',
    year: 2024,
    likes: 567,
    views: 3456,
    featured: true,
    tags: ['wedding', 'beach', 'intimate']
  },
  {
    id: 3,
    title: 'Vintage Garden Wedding',
    category: 'wedding',
    url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400',
    caption: 'Elegant garden wedding in Tuscany',
    location: 'Tuscany, Italy',
    year: 2023,
    likes: 432,
    views: 2789,
    featured: false,
    tags: ['wedding', 'garden', 'vintage']
  },
  
  // Portrait Category
  {
    id: 4,
    title: 'Urban Elegance',
    category: 'portrait',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400',
    caption: 'Editorial portrait in NYC',
    location: 'New York, USA',
    year: 2024,
    likes: 189,
    views: 2345,
    featured: true,
    tags: ['portrait', 'urban', 'editorial']
  },
  {
    id: 5,
    title: 'Ethereal Beauty',
    category: 'portrait',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
    caption: 'Dreamy portrait in Paris',
    location: 'Paris, France',
    year: 2024,
    likes: 634,
    views: 4567,
    featured: true,
    tags: ['portrait', 'fashion', 'dreamy']
  },
  {
    id: 6,
    title: 'Corporate Headshot',
    category: 'portrait',
    url: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400',
    caption: 'Professional corporate portrait',
    location: 'London, UK',
    year: 2024,
    likes: 98,
    views: 987,
    featured: false,
    tags: ['portrait', 'corporate', 'professional']
  },
  
  // Nature Category
  {
    id: 7,
    title: 'Misty Mountains',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=400',
    caption: 'Morning mist over the Swiss Alps',
    location: 'Swiss Alps',
    year: 2023,
    likes: 892,
    views: 7890,
    featured: true,
    tags: ['nature', 'mountains', 'landscape']
  },
  {
    id: 8,
    title: 'Wilderness Forest',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400',
    caption: 'Ancient forest in Oregon',
    location: 'Oregon, USA',
    year: 2023,
    likes: 745,
    views: 5678,
    featured: false,
    tags: ['nature', 'forest', 'trees']
  },
  {
    id: 9,
    title: 'Aurora Borealis',
    category: 'nature',
    url: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=400',
    caption: 'Northern lights in Iceland',
    location: 'Iceland',
    year: 2024,
    likes: 1234,
    views: 9876,
    featured: true,
    tags: ['nature', 'aurora', 'night']
  },
  
  // Street Category
  {
    id: 10,
    title: 'City Lights',
    category: 'street',
    url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=400',
    caption: 'Neon lights in Shibuya',
    location: 'Tokyo, Japan',
    year: 2024,
    likes: 423,
    views: 3456,
    featured: true,
    tags: ['street', 'city', 'night']
  },
  {
    id: 11,
    title: 'Street Life',
    category: 'street',
    url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400',
    caption: 'Candid moments in Istanbul',
    location: 'Istanbul, Turkey',
    year: 2024,
    likes: 345,
    views: 2345,
    featured: false,
    tags: ['street', 'candid', 'urban']
  },
  {
    id: 12,
    title: 'Morning Commute',
    category: 'street',
    url: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=400',
    caption: 'Busy streets of Manhattan',
    location: 'New York, USA',
    year: 2024,
    likes: 267,
    views: 1890,
    featured: false,
    tags: ['street', 'urban', 'morning']
  },
  
  // Events Category
  {
    id: 13,
    title: 'Corporate Gala',
    category: 'events',
    url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=400',
    caption: 'Annual corporate awards gala',
    location: 'London, UK',
    year: 2024,
    likes: 167,
    views: 987,
    featured: true,
    tags: ['events', 'corporate', 'gala']
  },
  {
    id: 14,
    title: 'Music Festival',
    category: 'events',
    url: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=400',
    caption: 'Live music festival moments',
    location: 'California, USA',
    year: 2024,
    likes: 891,
    views: 4567,
    featured: true,
    tags: ['events', 'music', 'festival']
  },
  
  // Travel Category
  {
    id: 15,
    title: 'Tropical Paradise',
    category: 'travel',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400',
    caption: 'Pristine beaches of Maldives',
    location: 'Maldives',
    year: 2024,
    likes: 789,
    views: 6789,
    featured: true,
    tags: ['travel', 'beach', 'paradise']
  },
  {
    id: 16,
    title: 'Desert Safari',
    category: 'travel',
    url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=400',
    caption: 'Sunset in the Sahara',
    location: 'Morocco',
    year: 2023,
    likes: 654,
    views: 5432,
    featured: false,
    tags: ['travel', 'desert', 'sunset']
  },
  
  // Commercial Category
  {
    id: 17,
    title: 'Product Showcase',
    category: 'commercial',
    url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400',
    caption: 'Luxury product photography',
    location: 'Studio, NYC',
    year: 2024,
    likes: 234,
    views: 1234,
    featured: true,
    tags: ['commercial', 'product', 'studio']
  },
  {
    id: 18,
    title: 'Fashion Campaign',
    category: 'commercial',
    url: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200',
    thumbnail: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=400',
    caption: 'Fashion lookbook shoot',
    location: 'Paris, France',
    year: 2024,
    likes: 567,
    views: 3456,
    featured: true,
    tags: ['commercial', 'fashion', 'editorial']
  }
];

// ==================== FEATURED GALLERIES ====================

export const FEATURED_GALLERIES = [
  {
    id: 1,
    title: 'Best of 2024',
    description: 'My favorite captures from this year',
    coverImage: PORTFOLIO_IMAGES[0].thumbnail,
    imageCount: 12,
    slug: 'best-of-2024'
  },
  {
    id: 2,
    title: 'Wedding Stories',
    description: 'Beautiful love stories from around the world',
    coverImage: PORTFOLIO_IMAGES[1].thumbnail,
    imageCount: 8,
    slug: 'wedding-stories'
  },
  {
    id: 3,
    title: 'Portrait Collection',
    description: 'Exploring the human connection',
    coverImage: PORTFOLIO_IMAGES[3].thumbnail,
    imageCount: 10,
    slug: 'portrait-collection'
  },
  {
    id: 4,
    title: 'Nature\'s Wonders',
    description: 'Capturing the beauty of our planet',
    coverImage: PORTFOLIO_IMAGES[6].thumbnail,
    imageCount: 15,
    slug: 'natures-wonders'
  }
];

// ==================== GETTER FUNCTIONS ====================

export const getPortfolioImagesByCategory = (categoryId) => {
  if (categoryId === 'all') return PORTFOLIO_IMAGES;
  return PORTFOLIO_IMAGES.filter(img => img.category === categoryId);
};

export const getFeaturedImages = () => {
  return PORTFOLIO_IMAGES.filter(img => img.featured);
};

export const getImageById = (id) => {
  return PORTFOLIO_IMAGES.find(img => img.id === id);
};

export const getRelatedImages = (currentImage, limit = 4) => {
  const sameCategory = PORTFOLIO_IMAGES.filter(
    img => img.category === currentImage.category && img.id !== currentImage.id
  );
  return sameCategory.slice(0, limit);
};

// ==================== EXPORT ALL ====================

export default {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_IMAGES,
  FEATURED_GALLERIES,
  getPortfolioImagesByCategory,
  getFeaturedImages,
  getImageById,
  getRelatedImages
};