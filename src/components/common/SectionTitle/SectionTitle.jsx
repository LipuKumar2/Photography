// src/components/common/SectionTitle/SectionTitle.jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const SectionTitle = ({
  subtitle,
  title,
  description,
  align = 'center', // center, left, right
  className = '',
  subtitleClassName = '',
  titleClassName = '',
  descriptionClassName = '',
  withDecoration = true,
  animated = true,
  delay = 0
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const alignClasses = {
    center: 'text-center mx-auto',
    left: 'text-left',
    right: 'text-right ml-auto'
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const TitleComponent = animated ? motion.div : 'div';
  const SubtitleComponent = animated ? motion.div : 'div';
  const DescriptionComponent = animated ? motion.div : 'div';

  return (
    <TitleComponent
      ref={ref}
      variants={containerVariants}
      initial={animated ? "hidden" : false}
      animate={animated && isInView ? "visible" : false}
      className={`max-w-3xl ${alignClasses[align]} ${className}`}
    >
      {/* Subtitle */}
      {subtitle && (
        <SubtitleComponent variants={itemVariants} className="mb-4">
          <span className={`text-gold text-sm md:text-base font-semibold tracking-wider uppercase ${subtitleClassName}`}>
            {subtitle}
          </span>
        </SubtitleComponent>
      )}

      {/* Title */}
      <SubtitleComponent variants={itemVariants} className="relative">
        <h2 className={`text-3xl md:text-4xl lg:text-5xl font-display font-bold ${titleClassName}`}>
          {title}
        </h2>
        
        {/* Decoration */}
        {withDecoration && align === 'center' && (
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gradient-gold rounded-full" />
        )}
        
        {withDecoration && align === 'left' && (
          <div className="absolute -bottom-4 left-0 w-16 h-0.5 bg-gradient-gold rounded-full" />
        )}
        
        {withDecoration && align === 'right' && (
          <div className="absolute -bottom-4 right-0 w-16 h-0.5 bg-gradient-gold rounded-full" />
        )}
      </SubtitleComponent>

      {/* Description */}
      {description && (
        <DescriptionComponent
          variants={itemVariants}
          className={`mt-6 text-gray-400 text-base md:text-lg leading-relaxed ${descriptionClassName}`}
        >
          {description}
        </DescriptionComponent>
      )}
    </TitleComponent>
  );
};

// Gradient Title
export const GradientTitle = ({ children, className = "", ...props }) => {
  return (
    <h2 className={`text-3xl md:text-4xl lg:text-5xl font-display font-bold gradient-text ${className}`} {...props}>
      {children}
    </h2>
  );
};

// Animated Counter Title
export const AnimatedCounterTitle = ({ value, label, className = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const duration = 2000;
      const increment = value / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className={`text-center ${className}`}>
      <div className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gold">
        {count}+
      </div>
      <div className="text-sm text-gray-400 mt-2">{label}</div>
    </div>
  );
};

export default SectionTitle;