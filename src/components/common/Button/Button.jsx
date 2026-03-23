// src/components/common/Button/Button.jsx
import { motion } from 'framer-motion';
import { useState } from 'react';

const Button = ({
  children,
  variant = 'primary', // primary, secondary, outline, ghost, gradient
  size = 'md', // sm, md, lg, xl
  fullWidth = false,
  disabled = false,
  loading = false,
  icon = null,
  iconPosition = 'left',
  onClick,
  className = '',
  type = 'button',
  ...props
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // Size configurations
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  };

  // Variant configurations
  const variants = {
    primary: 'bg-gradient-gold text-black hover:shadow-lg hover:shadow-gold/30',
    secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/20',
    outline: 'border-2 border-gold text-gold hover:bg-gold hover:text-black',
    ghost: 'text-gold hover:bg-white/10',
    gradient: 'bg-gradient-to-r from-gold via-yellow-500 to-gold text-black bg-size-200 hover:bg-pos-100'
  };

  const baseClasses = `
    relative
    font-semibold
    rounded-full
    transition-all
    duration-300
    ease-out
    inline-flex
    items-center
    justify-center
    gap-2
    ${fullWidth ? 'w-full' : ''}
    ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `;

  // Ripple effect
  const Ripple = ({ event }) => {
    const [ripples, setRipples] = useState([]);

    const addRipple = (event) => {
      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      const newRipple = {
        x,
        y,
        size,
        key: Date.now()
      };

      setRipples([...ripples, newRipple]);

      setTimeout(() => {
        setRipples(ripples => ripples.filter(r => r.key !== newRipple.key));
      }, 600);
    };

    return (
      <div className="absolute inset-0 overflow-hidden rounded-full">
        {ripples.map(ripple => (
          <span
            key={ripple.key}
            className="absolute rounded-full bg-white/30 animate-ripple"
            style={{
              width: ripple.size,
              height: ripple.size,
              top: ripple.y,
              left: ripple.x,
            }}
          />
        ))}
      </div>
    );
  };

  const handleClick = (e) => {
    if (disabled || loading) return;
    
    // Add ripple effect
    const rippleContainer = e.currentTarget.querySelector('.ripple-container');
    if (rippleContainer) {
      const ripple = document.createElement('span');
      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.className = 'absolute rounded-full bg-white/30 animate-ripple';
      
      rippleContainer.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }
    
    onClick && onClick(e);
  };

  return (
    <motion.button
      type={type}
      className={baseClasses}
      onClick={handleClick}
      disabled={disabled || loading}
      whileHover={!disabled && !loading ? { scale: 1.02, y: -2 } : {}}
      whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      {...props}
    >
      {/* Ripple Container */}
      <div className="ripple-container absolute inset-0 overflow-hidden rounded-full pointer-events-none" />
      
      {/* Loading Spinner */}
      {loading && (
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      
      {/* Icon Left */}
      {!loading && icon && iconPosition === 'left' && (
        <span className="transition-transform duration-300 group-hover:translate-x-[-2px]">
          {icon}
        </span>
      )}
      
      {/* Children */}
      <span className="relative z-10">{children}</span>
      
      {/* Icon Right */}
      {!loading && icon && iconPosition === 'right' && (
        <span className="transition-transform duration-300 group-hover:translate-x-[2px]">
          {icon}
        </span>
      )}
      
      {/* Hover Glow Effect */}
      {variant === 'primary' && isHovered && (
        <motion.div
          className="absolute inset-0 rounded-full bg-gold/20 blur-xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
};

// Icon Button Variant
export const IconButton = ({
  icon,
  variant = 'primary',
  size = 'md',
  onClick,
  className = '',
  ...props
}) => {
  const sizes = {
    sm: 'p-2',
    md: 'p-3',
    lg: 'p-4',
    xl: 'p-5'
  };

  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={`${sizes[size]} rounded-full ${className}`}
      icon={icon}
      {...props}
    />
  );
};

// Link Button
export const LinkButton = ({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  external = false,
  ...props
}) => {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="inline-block"
    >
      <Button variant={variant} size={size} className={className} {...props}>
        {children}
      </Button>
    </a>
  );
};

export default Button;