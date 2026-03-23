// src/components/ui/Loader/Loader.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';

const Loader = ({ isLoading = true }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center"
        >
          <div className="relative">
            {/* Camera Icon */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative z-10"
            >
              <Camera size={80} className="text-gold" />
            </motion.div>

            {/* Loading Rings */}
            <motion.div
              animate={{
                scale: [1, 1.5, 2, 2.5, 2],
                opacity: [0.5, 0.3, 0.2, 0.1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut"
              }}
              className="absolute inset-0 rounded-full border-4 border-gold/30"
            />
            
            <motion.div
              animate={{
                scale: [1, 1.3, 1.6, 1.9, 1],
                opacity: [0.3, 0.2, 0.1, 0, 0.3]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 rounded-full border-2 border-gold/50"
            />

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
            >
              <span className="text-gold text-sm tracking-wider">Loading...</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Skeleton Loader for images
export const ImageSkeleton = ({ className = "" }) => {
  return (
    <div className={`relative overflow-hidden bg-gray-800 rounded-lg ${className}`}>
      <motion.div
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
    </div>
  );
};

// Content Skeleton
export const ContentSkeleton = ({ lines = 3, className = "" }) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {[...Array(lines)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 0.8, 0.5] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.2
          }}
          className={`h-4 bg-gray-800 rounded ${i === 0 ? 'w-3/4' : 'w-full'}`}
        />
      ))}
    </div>
  );
};

export default Loader;