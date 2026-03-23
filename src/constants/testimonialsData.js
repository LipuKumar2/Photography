// src/constants/testimonialsData.js

// ==================== TESTIMONIALS ====================

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Bride',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200',
    text: 'Abhilash captured our wedding day perfectly. The photos are breathtaking, and he made us feel so comfortable throughout. Every time we look at them, we relive the magic of that day. Highly recommend!',
    rating: 5,
    event: 'Wedding Photography',
    date: '2024-01-15',
    location: 'Santorini, Greece'
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200',
    text: 'Working with Abhilash for our brand campaign was incredible. His attention to detail and creative vision elevated our project beyond expectations. Professional, punctual, and truly talented.',
    rating: 5,
    event: 'Commercial Shoot',
    date: '2024-01-10',
    location: 'New York, USA'
  },
  {
    id: 3,
    name: 'Emma Williams',
    role: 'Model',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200',
    text: 'The best photographer I\'ve ever worked with! Abhilash has an amazing ability to capture natural emotions. The portraits he took are stunning, and the whole experience was enjoyable.',
    rating: 5,
    event: 'Portrait Session',
    date: '2024-01-05',
    location: 'Paris, France'
  },
  {
    id: 4,
    name: 'David Rodriguez',
    role: 'Event Planner',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200',
    text: 'As an event planner, I\'ve worked with many photographers. Abhilash stands out for his professionalism, creativity, and ability to capture the essence of every moment. A true artist.',
    rating: 5,
    event: 'Corporate Event',
    date: '2023-12-20',
    location: 'London, UK'
  },
  {
    id: 5,
    name: 'Jessica & Mark Thompson',
    role: 'Wedding Couple',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=200',
    text: 'Abhilash went above and beyond for our wedding. The photos are absolutely stunning, and he captured moments we didn\'t even know happened. We\'re so grateful to have these memories forever.',
    rating: 5,
    event: 'Wedding Photography',
    date: '2023-12-15',
    location: 'Tuscany, Italy'
  },
  {
    id: 6,
    name: 'Lisa Anderson',
    role: 'Brand Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200',
    text: 'Abhilash understood our brand vision perfectly and delivered exceptional images that exceeded our expectations. His creative input was invaluable, and the final results are stunning.',
    rating: 5,
    event: 'Commercial Photography',
    date: '2023-12-10',
    location: 'Los Angeles, USA'
  },
  {
    id: 7,
    name: 'Robert Foster',
    role: 'Art Director',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200',
    text: 'One of the most talented photographers I\'ve collaborated with. His technical skills and artistic vision are exceptional. Looking forward to working together again.',
    rating: 5,
    event: 'Editorial Shoot',
    date: '2023-12-05',
    location: 'Berlin, Germany'
  },
  {
    id: 8,
    name: 'Amanda Lee',
    role: 'Influencer',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200',
    text: 'Absolutely loved working with Abhilash! He made me feel so comfortable and captured exactly the vibe I was going for. The photos turned out better than I imagined.',
    rating: 5,
    event: 'Content Creation',
    date: '2023-11-28',
    location: 'Miami, USA'
  }
];

// ==================== STATISTICS ====================

export const TESTIMONIAL_STATS = {
  totalReviews: 128,
  averageRating: 4.98,
  ratingDistribution: {
    5: 120,
    4: 6,
    3: 2,
    2: 0,
    1: 0
  },
  repeatClients: 45,
  referralRate: 85
};

// ==================== FEATURED TESTIMONIALS ====================

export const FEATURED_TESTIMONIALS = TESTIMONIALS.slice(0, 3);

// ==================== VIDEO TESTIMONIALS ====================

export const VIDEO_TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah & Michael',
    videoUrl: 'https://www.youtube.com/embed/xxxxx',
    thumbnail: '/images/testimonials/video-thumb-1.jpg'
  },
  {
    id: 2,
    name: 'Corporate Elite',
    videoUrl: 'https://www.youtube.com/embed/yyyyy',
    thumbnail: '/images/testimonials/video-thumb-2.jpg'
  }
];

// ==================== GETTER FUNCTIONS ====================

export const getTestimonialsByEvent = (event) => {
  return TESTIMONIALS.filter(t => t.event === event);
};

export const getAverageRating = () => {
  const sum = TESTIMONIALS.reduce((acc, curr) => acc + curr.rating, 0);
  return (sum / TESTIMONIALS.length).toFixed(2);
};

export const getTestimonialById = (id) => {
  return TESTIMONIALS.find(t => t.id === id);
};

// ==================== EXPORT ALL ====================

export default {
  TESTIMONIALS,
  TESTIMONIAL_STATS,
  FEATURED_TESTIMONIALS,
  VIDEO_TESTIMONIALS,
  getTestimonialsByEvent,
  getAverageRating,
  getTestimonialById
};