// src/components/sections/Portfolio/PortfolioGrid.jsx
import { motion } from 'framer-motion';
import { useState } from 'react';
import { ZoomIn, Heart } from 'lucide-react';

const PortfolioGrid = ({ images, onImageClick }) => {
  const [hoveredId, setHoveredId] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
    >
      {images.map((image, index) => (
        <motion.div
          key={image.id}
          variants={itemVariants}
          layout
          className="break-inside-avoid relative group cursor-pointer"
          onMouseEnter={() => setHoveredId(image.id)}
          onMouseLeave={() => setHoveredId(null)}
          onClick={() => onImageClick(index)}
        >
          <div className="relative overflow-hidden rounded-2xl">
            <motion.img
              src={image.thumbnail || image.url}
              alt={image.title}
              className="w-full h-auto object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
            />
            
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: hoveredId === image.id ? 1 : 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
            >
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-white text-xl font-semibold mb-2">{image.title}</h3>
                <p className="text-gray-300 text-sm mb-2">{image.location}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gold text-xs uppercase tracking-wider">
                    {image.category}
                  </span>
                  <div className="flex gap-3">
                    <Heart size={18} className="text-white/70 hover:text-red-500 transition-colors" />
                    <ZoomIn size={18} className="text-white/70 hover:text-gold transition-colors" />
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
      ))}
    </motion.div>
  );
};

export default PortfolioGrid;