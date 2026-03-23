// src/components/ui/Lightbox/Lightbox.jsx
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Minimize2, Download, Share2 } from 'lucide-react';

const Lightbox = ({ images, currentIndex, isOpen, onClose, onNext, onPrev }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const handleKeyDown = useCallback((e) => {
    if (!isOpen) return;
    
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onPrev();
    if (e.key === 'ArrowRight') onNext();
  }, [isOpen, onClose, onPrev, onNext]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) onNext();
    if (isRightSwipe) onPrev();
    
    setTouchStart(null);
    setTouchEnd(null);
  };

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = images[currentIndex].url;
    link.download = `abhilash-photo-${currentIndex + 1}.jpg`;
    link.click();
  };

  const shareImage = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Abhilash Photography',
          text: 'Check out this amazing photo!',
          url: images[currentIndex].url,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center"
          onClick={onClose}
        >
          {/* Close Button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-6 right-6 z-10 text-white hover:text-gold transition-colors"
            onClick={onClose}
          >
            <X size={32} />
          </motion.button>

          {/* Navigation Buttons */}
          {images.length > 1 && (
            <>
              <motion.button
                whileHover={{ scale: 1.1, x: -5 }}
                whileTap={{ scale: 0.9 }}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 z-10 glass-morphism p-3 rounded-full hover:bg-white/20 transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
              >
                <ChevronLeft size={32} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, x: 5 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 z-10 glass-morphism p-3 rounded-full hover:bg-white/20 transition-all"
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
              >
                <ChevronRight size={32} />
              </motion.button>
            </>
          )}

          {/* Controls */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex gap-4 glass-morphism px-4 py-2 rounded-full">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-white hover:text-gold transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(!isZoomed);
              }}
            >
              {isZoomed ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="text-white hover:text-gold transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                downloadImage();
              }}
            >
              <Download size={20} />
            </motion.button>
            
            {navigator.share && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="text-white hover:text-gold transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  shareImage();
                }}
              >
                <Share2 size={20} />
              </motion.button>
            )}
          </div>

          {/* Image Counter */}
          <div className="absolute top-6 left-6 z-10 glass-morphism px-4 py-2 rounded-full text-white text-sm">
            {currentIndex + 1} / {images.length}
          </div>

          {/* Main Image */}
          <motion.div
            className="relative max-w-7xl max-h-[90vh] mx-4"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <motion.img
              key={currentIndex}
              src={images[currentIndex].url}
              alt={images[currentIndex].title || `Photo ${currentIndex + 1}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ 
                scale: isZoomed ? 1.5 : 1,
                opacity: 1 
              }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-full max-h-[85vh] object-contain cursor-zoom-in"
              style={{ cursor: isZoomed ? 'zoom-out' : 'zoom-in' }}
              onClick={() => setIsZoomed(!isZoomed)}
            />
            
            {/* Caption */}
            {images[currentIndex].caption && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg"
              >
                <p className="text-white text-center">{images[currentIndex].caption}</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;