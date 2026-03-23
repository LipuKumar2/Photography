// src/components/sections/Portfolio/Portfolio.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import PortfolioFilter from './PortfolioFilter';
import PortfolioGrid from './PortfolioGrid';
import Lightbox from '../../ui/Lightbox';
import AnimatedText from '../../ui/AnimatedText';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const categories = [
    { id: 'all', name: 'All', count: 45 },
    { id: 'wedding', name: 'Wedding', count: 12 },
    { id: 'portrait', name: 'Portrait', count: 15 },
    { id: 'nature', name: 'Nature', count: 8 },
    { id: 'street', name: 'Street', count: 6 },
    { id: 'events', name: 'Events', count: 4 },
  ];

  const images = [
    {
      id: 1,
      title: 'Golden Hour Romance',
      category: 'wedding',
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400',
      caption: 'Wedding at sunset, Santorini',
      location: 'Santorini, Greece',
      year: 2024
    },
    {
      id: 2,
      title: 'Urban Elegance',
      category: 'portrait',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400',
      caption: 'Editorial portrait in NYC',
      location: 'New York, USA',
      year: 2024
    },
    {
      id: 3,
      title: 'Misty Mountains',
      category: 'nature',
      url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=400',
      caption: 'Morning mist in the Alps',
      location: 'Swiss Alps',
      year: 2023
    },
    {
      id: 4,
      title: 'City Lights',
      category: 'street',
      url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=400',
      caption: 'Night photography in Tokyo',
      location: 'Tokyo, Japan',
      year: 2024
    },
    {
      id: 5,
      title: 'Corporate Gala',
      category: 'events',
      url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=400',
      caption: 'Annual corporate event',
      location: 'London, UK',
      year: 2024
    },
    {
      id: 6,
      title: 'Beach Wedding',
      category: 'wedding',
      url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=400',
      caption: 'Intimate beach ceremony',
      location: 'Maldives',
      year: 2024
    },
    {
      id: 7,
      title: 'Ethereal Beauty',
      category: 'portrait',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
      caption: 'Fashion portrait',
      location: 'Paris, France',
      year: 2024
    },
    {
      id: 8,
      title: 'Wilderness',
      category: 'nature',
      url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400',
      caption: 'Forest landscape',
      location: 'Oregon, USA',
      year: 2023
    },
    {
      id: 9,
      title: 'Street Life',
      category: 'street',
      url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800',
      thumbnail: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400',
      caption: 'Candid street photography',
      location: 'Istanbul, Turkey',
      year: 2024
    }
  ];

  const handleImageClick = (index) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  const handleNext = () => {
    setCurrentImage((prev) => (prev + 1) % filteredImages.length);
  };

  const handlePrev = () => {
    setCurrentImage((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  const filteredImages = selectedCategory === 'all'
    ? images
    : images.filter(img => img.category === selectedCategory);

  return (
    <section id="portfolio" className="section-padding bg-charcoal-950/50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold tracking-wider uppercase text-sm mb-4 inline-block">
            Portfolio
          </span>
          
          <AnimatedText
            text="Featured Gallery"
            type="word"
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          />
          
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Explore my curated collection of visual stories captured around the world,
            each image telling its own unique narrative
          </p>
        </motion.div>

        {/* Filter Component */}
        <PortfolioFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Grid Component */}
        <PortfolioGrid
          images={filteredImages}
          onImageClick={handleImageClick}
        />

        {/* Lightbox Modal */}
        <Lightbox
          images={filteredImages}
          currentIndex={currentImage}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </section>
  );
};

export default Portfolio;