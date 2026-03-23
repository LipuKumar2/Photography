import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const slides = [
  {
    url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=80',
    title: 'Golden Hour Romance',
    sub: 'Where moments become eternal',
  },
  {
    url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1800&q=80',
    title: 'Cinematic Stories',
    sub: 'Every frame, intentional',
  },
  {
    url: 'https://images.unsplash.com/photo-1511285605577-4d62fb50d2f7?auto=format&fit=crop&w=1800&q=80',
    title: 'Emotional Portraits',
    sub: 'Capturing the essence of you',
  },
  {
    url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1800&q=80',
    title: 'Timeless Moments',
    sub: 'Award-winning photography worldwide',
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const scrollToNext = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden flex items-center justify-center">
      {/* Background Slides */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: 'easeInOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].url})` }}
          />
        </AnimatePresence>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-xs tracking-[0.5em] uppercase text-amber-400 mb-8 font-light"
        >
          Abhilash Photography — Est. 2014
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl font-light leading-none mb-8"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Where Moments
          <br />
          <em className="text-amber-300 not-italic font-light">Become</em> Eternal
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-sm tracking-widest text-white/60 mb-14 font-light uppercase"
        >
          Award-winning cinematic photography · Worldwide coverage
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="flex gap-5 justify-center flex-wrap"
        >
          <button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-11 py-4 bg-amber-500 text-black text-xs tracking-[0.25em] uppercase font-medium hover:bg-amber-400 transition-all duration-300 hover:-translate-y-0.5"
          >
            View Portfolio
          </button>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-11 py-4 bg-transparent border border-white/30 text-white text-xs tracking-[0.25em] uppercase font-light hover:border-amber-400 hover:text-amber-400 transition-all duration-300 hover:-translate-y-0.5"
          >
            Book a Session
          </button>
        </motion.div>
      </div>

      {/* Slide Dots */}
      <div className="absolute bottom-12 right-14 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-0.5 transition-all duration-500 ${i === current ? 'w-10 bg-amber-400' : 'w-5 bg-white/30'}`}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">Scroll</span>
        <ChevronDown size={18} className="text-amber-400" />
      </motion.div>
    </section>
  );
};

export default Hero;
