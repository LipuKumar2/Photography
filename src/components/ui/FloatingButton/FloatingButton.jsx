// src/components/ui/FloatingButton/FloatingButton.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, X, Phone, Mail, MessageCircle } from 'lucide-react';

const FloatingButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const actions = [
    { icon: <Phone size={20} />, label: 'Call Now', href: 'tel:+15551234567', color: 'bg-green-500' },
    { icon: <Mail size={20} />, label: 'Email Us', href: 'mailto:hello@abhilashphotography.com', color: 'bg-blue-500' },
    { icon: <MessageCircle size={20} />, label: 'WhatsApp', href: 'https://wa.me/15551234567', color: 'bg-green-600' },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (isOpen && !e.target.closest('.floating-menu')) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen]);

  return (
    <div className="fixed bottom-8 right-8 z-50 floating-menu">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="absolute bottom-20 right-0 mb-2 space-y-3"
          >
            {actions.map((action, index) => (
              <motion.a
                key={index}
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, x: -5 }}
                className={`flex items-center gap-3 glass-morphism ${action.color} bg-opacity-90 backdrop-blur-md px-4 py-3 rounded-full shadow-lg group`}
              >
                <span className="text-white">{action.icon}</span>
                <span className="text-white text-sm font-medium">{action.label}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative bg-gradient-gold text-black p-4 rounded-full shadow-2xl shadow-gold/30 hover:shadow-gold/50 transition-all duration-300"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="book"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <Calendar size={24} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full animate-ping bg-gold/40 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.button>
    </div>
  );
};

export default FloatingButton;