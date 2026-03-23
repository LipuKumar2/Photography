// src/components/ui/GlassCard/GlassCard.jsx
import { motion } from 'framer-motion';

const GlassCard = ({ 
  children, 
  className = "", 
  hoverEffect = true,
  blurStrength = "md", // sm, md, lg
  borderGlow = false,
  padding = "p-6",
  onClick,
  ...props 
}) => {
  const blurMap = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-lg"
  };

  const baseClasses = `
    ${blurMap[blurStrength]}
    bg-white/5
    border
    ${borderGlow ? 'border-gold/30' : 'border-white/10'}
    rounded-2xl
    ${padding}
    transition-all
    duration-300
    ${hoverEffect ? 'hover:bg-white/10 hover:scale-[1.02] hover:shadow-2xl' : ''}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `;

  const cardVariants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    hover: hoverEffect ? { 
      y: -8,
      transition: { duration: 0.3, ease: "easeOut" }
    } : {}
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ once: true, amount: 0.3 }}
      className={baseClasses}
      onClick={onClick}
      {...props}
    >
      {borderGlow && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-gold opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
      )}
      {children}
    </motion.div>
  );
};

// GlassCard with gradient border
export const GradientGlassCard = ({ children, className = "", ...props }) => {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-0.5 bg-gradient-gold rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-500" />
      <GlassCard 
        className="relative bg-black/80 backdrop-blur-md border-0"
        hoverEffect={false}
        {...props}
      >
        {children}
      </GlassCard>
    </div>
  );
};

// GlassCard with inner glow
export const GlowGlassCard = ({ children, className = "", ...props }) => {
  return (
    <GlassCard 
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-radial from-gold/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {children}
    </GlassCard>
  );
};

export default GlassCard;