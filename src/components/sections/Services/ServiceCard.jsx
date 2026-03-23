// src/components/sections/Services/ServiceCard.jsx
import { motion } from 'framer-motion';
import { Check, TrendingUp } from 'lucide-react';

const ServiceCard = ({ service, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, delay: index * 0.1 }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -10 }}
      className={`relative group ${service.popular ? 'scale-105 z-10' : ''}`}
    >
      {service.popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
          <div className="bg-gradient-gold text-black px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
            <TrendingUp size={14} />
            Most Popular
          </div>
        </div>
      )}
      
      <div className={`relative h-full glass-morphism rounded-3xl p-8 transition-all duration-300 ${
        service.popular 
          ? 'border-gold/50 shadow-2xl shadow-gold/20' 
          : 'hover:bg-white/10'
      }`}>
        {/* Icon */}
        <div className="relative mb-6">
          <div className={`text-gold ${service.popular ? 'animate-float' : ''}`}>
            {service.icon}
          </div>
          <div className={`absolute inset-0 bg-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        </div>

        {/* Title & Price */}
        <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
        <div className="mb-4">
          <span className="text-3xl font-display font-bold text-gold">{service.price}</span>
          <span className="text-gray-500 text-sm ml-1">/ session</span>
        </div>
        
        {/* Duration */}
        <div className="mb-4 text-sm text-gray-400">
          Duration: {service.duration}
        </div>

        {/* Description */}
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {service.description}
        </p>

        {/* Features */}
        <div className="space-y-3 mb-8">
          {service.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <Check size={16} className="text-gold flex-shrink-0" />
              <span className="text-sm text-gray-300">{feature}</span>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
            service.popular
              ? 'bg-gradient-gold text-black shadow-lg shadow-gold/30'
              : 'border border-gold/30 text-gold hover:bg-gold hover:text-black'
          }`}
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Book This Package
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ServiceCard;