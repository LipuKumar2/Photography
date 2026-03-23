// src/components/common/ImageLoader/ImageLoader.jsx
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Image as ImageIcon } from 'lucide-react';

const ImageLoader = ({
  src,
  alt,
  className = "",
  placeholderClassName = "",
  loadingClassName = "",
  errorClassName = "",
  objectFit = "cover", // cover, contain, fill, none, scale-down
  blur = true,
  lazyLoad = true,
  threshold = 0.1,
  onLoad,
  onError,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isVisible, setIsVisible] = useState(!lazyLoad);
  const imgRef = useRef(null);
  const containerRef = useRef(null);

  // Lazy loading with Intersection Observer
  useEffect(() => {
    if (!lazyLoad) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin: '50px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [lazyLoad, threshold]);

  const handleLoad = () => {
    setIsLoading(false);
    onLoad && onLoad();
  };

  const handleError = () => {
    setIsLoading(false);
    setIsError(true);
    onError && onError();
  };

  const objectFitClasses = {
    cover: 'object-cover',
    contain: 'object-contain',
    fill: 'object-fill',
    none: 'object-none',
    'scale-down': 'object-scale-down'
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <AnimatePresence mode="wait">
        {/* Loading State */}
        {isLoading && isVisible && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 flex items-center justify-center bg-gray-900 ${loadingClassName}`}
          >
            <div className="relative">
              <Loader2 className="w-8 h-8 text-gold animate-spin" />
              <div className="absolute inset-0 animate-ping bg-gold/20 rounded-full" />
            </div>
          </motion.div>
        )}

        {/* Error State */}
        {isError && isVisible && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`absolute inset-0 flex flex-col items-center justify-center bg-gray-900 ${errorClassName}`}
          >
            <ImageIcon className="w-12 h-12 text-gray-600 mb-2" />
            <p className="text-gray-500 text-sm">Failed to load image</p>
          </motion.div>
        )}

        {/* Actual Image */}
        {isVisible && (
          <motion.img
            key="image"
            src={src}
            alt={alt}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ 
              opacity: isLoading ? 0 : 1,
              scale: isLoading ? 1.05 : 1
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            onLoad={handleLoad}
            onError={handleError}
            className={`w-full h-full ${objectFitClasses[objectFit]} ${blur && isLoading ? 'blur-sm' : ''} transition-all duration-500`}
            loading={lazyLoad ? "lazy" : "eager"}
          />
        )}
      </AnimatePresence>

      {/* Blur Overlay for Loading */}
      {blur && isLoading && isVisible && (
        <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm" />
      )}
    </div>
  );
};

// Progressive Image Loader
export const ProgressiveImageLoader = ({
  lowResSrc,
  highResSrc,
  alt,
  className = "",
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative ${className}`}>
      {/* Low Resolution Image */}
      <img
        src={lowResSrc}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-700 ${
          isLoaded ? 'opacity-0' : 'opacity-100 blur-sm'
        }`}
      />
      
      {/* High Resolution Image */}
      <img
        src={highResSrc}
        alt={alt}
        onLoad={() => setIsLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
};

// Background Image Loader
export const BackgroundImageLoader = ({
  src,
  children,
  className = "",
  overlay = true,
  overlayOpacity = 0.5,
  blur = true,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '100px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && src) {
      const img = new Image();
      img.src = src;
      img.onload = () => setIsLoaded(true);
    }
  }, [isVisible, src]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      {/* Background Image */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-all duration-1000 ${
          isLoaded ? 'scale-100' : 'scale-110'
        }`}
        style={{
          backgroundImage: `url(${src})`,
          filter: blur && !isLoaded ? 'blur(8px)' : 'none'
        }}
      />
      
      {/* Overlay */}
      {overlay && (
        <div
          className="absolute inset-0 bg-black transition-opacity duration-500"
          style={{ opacity: overlayOpacity }}
        />
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

// Image Gallery Item
export const GalleryImage = ({
  src,
  alt,
  thumbnail,
  title,
  description,
  onClick,
  className = "",
  ...props
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative group cursor-pointer overflow-hidden rounded-2xl ${className}`}
      onClick={onClick}
    >
      <ImageLoader
        src={thumbnail || src}
        alt={alt}
        className="w-full h-full"
        objectFit="cover"
      />
      
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"
      >
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          {title && (
            <h3 className="text-white text-lg font-semibold mb-1">{title}</h3>
          )}
          {description && (
            <p className="text-gray-300 text-sm">{description}</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ImageLoader;