// src/components/ui/ParallaxSection/ParallaxSection.jsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ParallaxSection = ({ 
  children, 
  className = "",
  speed = 0.5,
  direction = "up", // up, down, left, right
  offset = 100,
  bgImage,
  overlay = true,
  overlayOpacity = 0.6
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // FIX 1: Call useTransform unconditionally at the top level.
  // Compute both axes up front; only one will be used based on direction.
  const distance = offset * speed;
  const isHorizontal = direction === "left" || direction === "right";
  const isReversed = direction === "down" || direction === "right";

  const yValue = useTransform(
    scrollYProgress,
    [0, 1],
    isHorizontal
      ? [0, 0]
      : isReversed
        ? [-distance, distance]
        : [distance, -distance]
  );

  const xValue = useTransform(
    scrollYProgress,
    [0, 1],
    !isHorizontal
      ? [0, 0]
      : isReversed
        ? [-distance, distance]
        : [distance, -distance]
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {bgImage && (
        <>
          {/* FIX 2: Merge both style objects into one prop instead of declaring style twice. */}
          <motion.div
            style={{
              y: yValue,
              x: xValue,
              backgroundImage: `url(${bgImage})`,
            }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
          />
          {overlay && (
            <div 
              className="absolute inset-0 bg-black"
              style={{ opacity: overlayOpacity }}
            />
          )}
        </>
      )}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

// Image with parallax effect
export const ParallaxImage = ({ src, alt, speed = 0.3, className = "" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100 * speed]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale }}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

// Text parallax effect
export const ParallaxText = ({ children, speed = 0.2, className = "" }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], [-100 * speed, 100 * speed]);

  return (
    <motion.div ref={ref} style={{ x }} className={className}>
      {children}
    </motion.div>
  );
};

export default ParallaxSection;