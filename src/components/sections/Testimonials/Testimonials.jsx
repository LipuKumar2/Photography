import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const TESTIMONIALS = [
  {
    name: 'Sarah & Michael',
    role: 'Wedding Couple',
    img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=100&q=80',
    text: 'Abhilash captured our wedding day perfectly. Every photo tells an entire story — the laughter, the tears, the quiet glances. We relive that day every time we open our album.',
  },
  {
    name: 'Emma Williams',
    role: 'Portrait Client',
    img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    text: 'The most talented photographer I have ever worked with. His ability to capture authentic emotion is unparalleled. The portraits he created are absolutely breathtaking.',
  },
  {
    name: 'Michael Chen',
    role: 'Creative Director',
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    text: 'Our brand campaign exceeded every expectation. Abhilash brought a cinematic vision that elevated our project beyond what we imagined possible. Truly exceptional work.',
  },
  {
    name: 'David Rodriguez',
    role: 'Event Planner',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    text: 'I have worked with countless photographers across my career. Abhilash stands in a category of his own — professional, creative, emotionally intelligent. A true artist.',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  useEffect(() => {
    const t = setInterval(() => setCurrent(p => (p + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="bg-[#0a0a0a] py-32 px-6 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-amber-400/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-amber-400 block mb-4">Client Stories</span>
          <h2 className="text-5xl md:text-6xl font-light text-white mb-16" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            What They <em className="text-amber-300 not-italic">Say</em>
          </h2>
        </motion.div>

        {/* Quote */}
        <div
          className="text-7xl font-serif text-amber-400/25 leading-none mb-8 select-none"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          "
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={current}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5 }}
            className="text-xl md:text-2xl font-light italic text-white/80 leading-relaxed mb-12 min-h-[120px]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {TESTIMONIALS[current].text}
          </motion.p>
        </AnimatePresence>

        {/* Stars */}
        <div className="text-amber-400 tracking-[0.35em] text-xs mb-8">★ ★ ★ ★ ★</div>

        {/* Author */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`author-${current}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center justify-center gap-4"
          >
            <img
              src={TESTIMONIALS[current].img}
              alt={TESTIMONIALS[current].name}
              className="w-12 h-12 rounded-full object-cover border-2 border-amber-500"
            />
            <div className="text-left">
              <p className="text-white text-sm font-medium tracking-wide">{TESTIMONIALS[current].name}</p>
              <p className="text-amber-400 text-[10px] tracking-[0.2em] uppercase mt-0.5">{TESTIMONIALS[current].role}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-0.5 transition-all duration-400 ${i === current ? 'w-11 bg-amber-400' : 'w-6 bg-white/20'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
