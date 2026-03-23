// src/components/sections/Hero/Hero.jsx
import { useState, useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { ChevronDown, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import AnimatedText from '../../ui/AnimatedText';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef(null);
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref);

  const slides = [
    {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000',
      title: 'Cinematic Stories',
      subtitle: 'Where moments become timeless'
    },
    {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=2000',
      title: 'Emotional Portraits',
      subtitle: 'Capturing the essence of you'
    },
    {
      type: 'image',
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000',
      title: 'Wedding Magic',
      subtitle: 'Your love story, beautifully told'
    }
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay: 0.5 }
    });
  }, [controls, currentSlide]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const scrollToNext = () => {
    const nextSection = document.getElementById('about');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentSlide === index ? 1 : 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            {slide.type === 'video' ? (
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={slide.url} type="video/mp4" />
              </video>
            ) : (
              <div
                className="w-full h-full bg-cover bg-center transform scale-110"
                style={{
                  backgroundImage: `url(${slide.url})`,
                  transform: `scale(${currentSlide === index ? 1.1 : 1})`,
                  transition: 'transform 8s ease-out'
                }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          </motion.div>
        ))}
      </div>

      {/* Video Control Buttons */}
      {showVideo && (
        <div className="absolute bottom-24 left-6 z-20 flex gap-3">
          <button
            onClick={togglePlay}
            className="glass-morphism p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button
            onClick={toggleMute}
            className="glass-morphism p-2 rounded-full hover:bg-white/20 transition-colors"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      )}

      {/* Hero Content */}
      <div className="relative h-full flex items-center justify-center">
        <motion.div
          ref={ref}
          animate={controls}
          className="text-center px-6 max-w-6xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <span className="text-gold text-sm md:text-base tracking-[0.3em] uppercase font-light">
              Abhilash Photography
            </span>
          </motion.div>

          <AnimatedText
            text="Capturing Life's"
            type="word"
            animation="fadeUp"
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-4"
          />
          
          <AnimatedText
            text="Most Beautiful Moments"
            type="word"
            animation="fadeUp"
            delay={0.3}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-8 gradient-text"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed"
          >
            {slides[currentSlide].subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-gradient-gold text-black font-semibold rounded-full overflow-hidden shadow-xl shadow-gold/30"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="relative z-10">Book a Session</span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 glass-morphism rounded-full hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2 group"
              onClick={() => setShowVideo(!showVideo)}
            >
              <Play size={20} className="group-hover:scale-110 transition-transform" />
              <span>View Showreel</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer z-20"
        onClick={scrollToNext}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-gray-400 uppercase tracking-wider">Scroll</span>
          <ChevronDown className="text-gold" size={24} />
        </div>
      </motion.div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-8 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 ${
              currentSlide === index
                ? 'w-8 h-1.5 bg-gold'
                : 'w-4 h-1.5 bg-white/50 hover:bg-white/80'
            } rounded-full`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;