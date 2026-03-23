// src/components/layout/Header/Header.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Camera, ChevronDown } from 'lucide-react';
import { NAV_LINKS } from '../../../constants/data';
import { useScrollPosition } from '../../../hooks/useScrollPosition';
import './Header.module.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const scrollPosition = useScrollPosition();

  useEffect(() => {
    setScrolled(scrollPosition > 50);
  }, [scrollPosition]);

  useEffect(() => {
    const sections = NAV_LINKS.map(link => link.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { 
        duration: 0.6,
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <>
      <motion.header
        variants={headerVariants}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-morphism backdrop-blur-xl py-3 shadow-2xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => scrollToSection('home')}
            >
              <div className="relative">
                <Camera className="text-gold" size={32} />
                <motion.div
                  className="absolute inset-0 bg-gold blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300"
                  style={{ filter: 'blur(8px)' }}
                />
              </div>
              <span className="text-2xl md:text-3xl font-display font-bold tracking-wide">
                Abhilash<span className="gradient-text">.</span>
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <motion.button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  whileHover={{ y: -2 }}
                  className="relative group"
                >
                  <span className={`text-base font-medium transition-colors ${
                    activeSection === link.id 
                      ? 'text-gold' 
                      : 'text-gray-300 hover:text-gold'
                  }`}>
                    {link.label}
                  </span>
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-gold transition-all duration-300 ${
                    activeSection === link.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </motion.button>
              ))}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 bg-gradient-gold text-black font-semibold rounded-full shadow-lg shadow-gold/30 hover:shadow-gold/50 transition-all duration-300"
                onClick={() => scrollToSection('contact')}
              >
                Book Now
              </motion.button>
            </nav>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="md:hidden text-gray-300 hover:text-gold transition-colors"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          </div>
        </div>

        {/* Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 bg-gradient-gold"
          initial={{ width: 0 }}
          animate={{ width: `${(scrollPosition / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%` }}
          transition={{ duration: 0.1 }}
        />
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-80 bg-gradient-dark border-l border-white/10 z-50 md:hidden"
            >
              <div className="flex flex-col h-full">
                <div className="flex justify-end p-6">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-300 hover:text-gold transition-colors"
                  >
                    <X size={28} />
                  </button>
                </div>
                
                <div className="flex-1 flex flex-col gap-6 px-8">
                  {NAV_LINKS.map((link, index) => (
                    <motion.button
                      key={link.id}
                      initial={{ x: 50, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => scrollToSection(link.id)}
                      className="text-left text-2xl font-display text-gray-300 hover:text-gold transition-colors py-3 border-b border-white/10"
                    >
                      {link.label}
                    </motion.button>
                  ))}
                  
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 w-full py-4 bg-gradient-gold text-black font-semibold rounded-full shadow-lg"
                    onClick={() => {
                      scrollToSection('contact');
                      setIsOpen(false);
                    }}
                  >
                    Book a Session
                  </motion.button>
                </div>
                
                <div className="p-8 border-t border-white/10">
                  <p className="text-sm text-gray-400 text-center">
                    © 2024 Abhilash Photography
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;