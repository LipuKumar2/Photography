// src/pages/Gallery/Gallery.jsx
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, Grid3x3, LayoutGrid, List } from 'lucide-react';
import { Lightbox, ImageLoader } from '../../components/ui';
import { SectionTitle } from '../../components/common';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid, masonry, list
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Categories
  const categories = [
    { id: 'all', name: 'All', count: 0 },
    { id: 'wedding', name: 'Wedding', count: 0 },
    { id: 'portrait', name: 'Portrait', count: 0 },
    { id: 'nature', name: 'Nature', count: 0 },
    { id: 'street', name: 'Street', count: 0 },
    { id: 'events', name: 'Events', count: 0 },
    { id: 'travel', name: 'Travel', count: 0 },
    { id: 'commercial', name: 'Commercial', count: 0 }
  ];

  // Mock gallery images data
  const galleryImages = [
    {
      id: 1,
      title: 'Golden Hour Romance',
      category: 'wedding',
      url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=400',
      location: 'Santorini, Greece',
      year: 2024,
      likes: 245,
      views: 1234,
      description: 'A beautiful sunset wedding ceremony captured during golden hour'
    },
    {
      id: 2,
      title: 'Urban Elegance',
      category: 'portrait',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400',
      location: 'New York, USA',
      year: 2024,
      likes: 189,
      views: 2345,
      description: 'Editorial portrait in the heart of Manhattan'
    },
    {
      id: 3,
      title: 'Misty Mountains',
      category: 'nature',
      url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=400',
      location: 'Swiss Alps',
      year: 2023,
      likes: 567,
      views: 4567,
      description: 'Morning mist covering the majestic Alps'
    },
    {
      id: 4,
      title: 'City Lights',
      category: 'street',
      url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=400',
      location: 'Tokyo, Japan',
      year: 2024,
      likes: 423,
      views: 3456,
      description: 'Neon lights and urban life in Shibuya'
    },
    {
      id: 5,
      title: 'Corporate Excellence',
      category: 'commercial',
      url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=400',
      location: 'London, UK',
      year: 2024,
      likes: 167,
      views: 987,
      description: 'Corporate event photography'
    },
    {
      id: 6,
      title: 'Beach Paradise',
      category: 'travel',
      url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400',
      location: 'Maldives',
      year: 2024,
      likes: 789,
      views: 6789,
      description: 'Tropical paradise captured at sunrise'
    },
    {
      id: 7,
      title: 'Ethereal Beauty',
      category: 'portrait',
      url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400',
      location: 'Paris, France',
      year: 2024,
      likes: 634,
      views: 4567,
      description: 'Fashion portrait in Parisian streets'
    },
    {
      id: 8,
      title: 'Wilderness',
      category: 'nature',
      url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=400',
      location: 'Oregon, USA',
      year: 2023,
      likes: 892,
      views: 7890,
      description: 'Ancient forest in the Pacific Northwest'
    },
    {
      id: 9,
      title: 'Street Stories',
      category: 'street',
      url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=400',
      location: 'Istanbul, Turkey',
      year: 2024,
      likes: 345,
      views: 2345,
      description: 'Candid moments in Istanbul'
    },
    {
      id: 10,
      title: 'Wedding Bliss',
      category: 'wedding',
      url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1200',
      thumbnail: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=400',
      location: 'Bali, Indonesia',
      year: 2024,
      likes: 567,
      views: 4567,
      description: 'Intimate beach wedding ceremony'
    }
  ];

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setImages(galleryImages);
      setFilteredImages(galleryImages);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    // Update category counts
    const updatedCategories = categories.map(cat => ({
      ...cat,
      count: cat.id === 'all' 
        ? images.length 
        : images.filter(img => img.category === cat.id).length
    }));
  }, [images]);

  // Filter images based on category and search term
  useEffect(() => {
    let filtered = images;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(img => img.category === selectedCategory);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(img => 
        img.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredImages(filtered);
  }, [selectedCategory, searchTerm, images]);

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

  // View mode components
  const renderGrid = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredImages.map((image, index) => (
        <GalleryCard
          key={image.id}
          image={image}
          onClick={() => handleImageClick(index)}
        />
      ))}
    </div>
  );

  const renderMasonry = () => (
    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
      {filteredImages.map((image, index) => (
        <div key={image.id} className="break-inside-avoid">
          <GalleryCard
            image={image}
            onClick={() => handleImageClick(index)}
            masonry
          />
        </div>
      ))}
    </div>
  );

  const renderList = () => (
    <div className="space-y-6">
      {filteredImages.map((image, index) => (
        <ListCard
          key={image.id}
          image={image}
          onClick={() => handleImageClick(index)}
        />
      ))}
    </div>
  );

  const renderContent = () => {
    switch (viewMode) {
      case 'masonry':
        return renderMasonry();
      case 'list':
        return renderList();
      default:
        return renderGrid();
    }
  };

  // Page transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen pt-24"
    >
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=2000"
            alt="Gallery Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </div>
        
        <div className="relative h-full flex items-center justify-center text-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-4"
            >
              Visual <span className="gradient-text">Stories</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-300 max-w-2xl mx-auto"
            >
              Explore my collection of captured moments from around the world
            </motion.p>
          </div>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          {/* Filters and Search */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              {/* Search Bar */}
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search photos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gold transition-all"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              {/* View Controls */}
              <div className="flex items-center gap-4">
                {/* View Mode Toggle */}
                <div className="glass-morphism rounded-xl p-1 flex gap-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === 'grid' ? 'bg-gold text-black' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <Grid3x3 size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('masonry')}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === 'masonry' ? 'bg-gold text-black' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <LayoutGrid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === 'list' ? 'bg-gold text-black' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    <List size={20} />
                  </button>
                </div>

                {/* Filter Button (Mobile) */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden glass-morphism p-3 rounded-xl"
                >
                  <Filter size={20} />
                </button>
              </div>
            </div>

            {/* Category Filters */}
            <div className={`mt-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="flex flex-wrap gap-3">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-5 py-2 rounded-full transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-gold text-black font-semibold'
                        : 'glass-morphism text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {category.name}
                    <span className="ml-2 text-xs opacity-75">({category.count})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Loading State */}
          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-gold/30 border-t-gold rounded-full animate-spin" />
                <div className="absolute inset-0 animate-pulse bg-gold/20 rounded-full" />
              </div>
            </div>
          ) : (
            <>
              {/* Results Count */}
              <div className="mb-6 text-gray-400">
                Found {filteredImages.length} {filteredImages.length === 1 ? 'photo' : 'photos'}
              </div>

              {/* Gallery Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={viewMode + selectedCategory + searchTerm}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {filteredImages.length > 0 ? (
                    renderContent()
                  ) : (
                    <EmptyState />
                  )}
                </motion.div>
              </AnimatePresence>
            </>
          )}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        images={filteredImages}
        currentIndex={currentImage}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </motion.div>
  );
};

// Gallery Card Component
const GalleryCard = ({ image, onClick, masonry = false }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl"
      onClick={onClick}
    >
      <div className="relative">
        <ImageLoader
          src={image.url}
          alt={image.title}
          className="w-full"
          style={{ height: masonry ? 'auto' : '300px' }}
          objectFit="cover"
        />
        
        {/* Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
        >
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="text-white text-lg font-semibold mb-1">{image.title}</h3>
            <p className="text-gray-300 text-sm mb-2">{image.location}</p>
            <div className="flex items-center justify-between">
              <span className="text-gold text-xs uppercase tracking-wider">
                {image.category}
              </span>
              <div className="flex gap-3 text-xs text-gray-400">
                <span>❤️ {image.likes}</span>
                <span>👁️ {image.views}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-xs text-gold rounded-full">
            {image.category}
          </span>
        </div>

        {/* Year Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-xs text-white rounded-full">
            {image.year}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

// List Card Component
const ListCard = ({ image, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ x: 8 }}
      className="glass-morphism rounded-2xl overflow-hidden cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex flex-col md:flex-row">
        <div className="md:w-72 h-48 md:h-auto">
          <ImageLoader
            src={image.thumbnail}
            alt={image.title}
            className="w-full h-full"
            objectFit="cover"
          />
        </div>
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-semibold mb-1 group-hover:text-gold transition-colors">
                {image.title}
              </h3>
              <p className="text-gray-400 text-sm">{image.location} • {image.year}</p>
            </div>
            <span className="px-3 py-1 bg-gold/20 text-gold text-xs rounded-full">
              {image.category}
            </span>
          </div>
          <p className="text-gray-300 mb-4 line-clamp-2">{image.description}</p>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <span>❤️ {image.likes} likes</span>
            <span>👁️ {image.views} views</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Empty State Component
const EmptyState = () => {
  return (
    <div className="text-center py-20">
      <div className="text-6xl mb-4">📸</div>
      <h3 className="text-2xl font-display font-bold mb-2">No photos found</h3>
      <p className="text-gray-400">Try adjusting your search or filter to find what you're looking for.</p>
    </div>
  );
};

export default Gallery;