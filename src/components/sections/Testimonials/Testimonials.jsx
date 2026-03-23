// src/components/sections/Testimonials/Testimonials.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import AnimatedText from '../../ui/AnimatedText';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Bride',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200',
      text: 'Abhilash captured our wedding day perfectly. The photos are breathtaking, and he made us feel so comfortable throughout. Every time we look at them, we relive the magic of that day. Highly recommend!',
      rating: 5,
      event: 'Wedding Photography'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200',
      text: 'Working with Abhilash for our brand campaign was incredible. His attention to detail and creative vision elevated our project beyond expectations. Professional, punctual, and truly talented.',
      rating: 5,
      event: 'Commercial Shoot'
    },
    {
      id: 3,
      name: 'Emma Williams',
      role: 'Model',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200',
      text: 'The best photographer I\'ve ever worked with! Abhilash has an amazing ability to capture natural emotions. The portraits he took are stunning, and the whole experience was enjoyable.',
      rating: 5,
      event: 'Portrait Session'
    },
    {
      id: 4,
      name: 'David Rodriguez',
      role: 'Event Planner',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200',
      text: 'As an event planner, I\'ve worked with many photographers. Abhilash stands out for his professionalism, creativity, and ability to capture the essence of every moment. A true artist.',
      rating: 5,
      event: 'Corporate Event'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold tracking-wider uppercase text-sm mb-4 inline-block">
            Testimonials
          </span>
          
          <AnimatedText
            text="Client Stories"
            type="word"
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          />
          
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Don't just take our word for it - hear what our clients have to say
            about their experience working with us
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5 }}
              className="glass-morphism rounded-3xl p-8 md:p-12"
            >
              <div className="flex flex-col items-center text-center">
                {/* Quote Icon */}
                <Quote className="text-gold mb-6" size={48} />
                
                {/* Testimonial Text */}
                <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl">
                  "{testimonials[currentIndex].text}"
                </p>
                
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} size={20} className="fill-gold text-gold" />
                  ))}
                </div>
                
                {/* Client Info */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-4">
                    <img
                      src={testimonials[currentIndex].image}
                      alt={testimonials[currentIndex].name}
                      className="w-20 h-20 rounded-full object-cover border-2 border-gold"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-gold rounded-full p-1">
                      <Star size={12} className="fill-black text-black" />
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold mb-1">{testimonials[currentIndex].name}</h4>
                  <p className="text-gold text-sm mb-2">{testimonials[currentIndex].role}</p>
                  <p className="text-gray-500 text-xs uppercase tracking-wider">
                    {testimonials[currentIndex].event}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 lg:-translate-x-12 glass-morphism p-3 rounded-full hover:bg-white/20 transition-all"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 lg:translate-x-12 glass-morphism p-3 rounded-full hover:bg-white/20 transition-all"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`transition-all duration-300 ${
                index === currentIndex
                  ? 'w-8 h-2 bg-gold rounded-full'
                  : 'w-2 h-2 bg-gray-600 rounded-full hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;