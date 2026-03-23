import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const stats = [
  { n: '500+', l: 'Projects' },
  { n: '50+', l: 'Awards' },
  { n: '1000+', l: 'Happy Clients' },
];

const About = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="about" className="bg-[#111] py-32 px-6 md:px-16 lg:px-24">
      <div
        ref={ref}
        className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center"
      >
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=800&q=80"
            alt="Photographer at work"
            className="w-full h-[580px] object-cover grayscale-[20%]"
          />
          {/* Badge */}
          <div className="absolute -bottom-8 -right-8 bg-amber-500 text-black w-28 h-28 flex flex-col items-center justify-center">
            <span className="font-serif text-4xl font-semibold leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>10</span>
            <span className="text-[9px] tracking-widest uppercase text-center leading-tight mt-1">Years of<br />Mastery</span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-amber-400 block mb-5">
            The Vision Behind the Lens
          </span>
          <h2
            className="text-5xl md:text-6xl font-light leading-tight mb-8 text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Crafting <em className="text-amber-300 not-italic">Visual</em>{' '}
            Masterpieces
          </h2>
          <p className="text-sm leading-relaxed text-white/60 mb-5 font-light">
            With over a decade behind the lens, I've dedicated my life to capturing
            the raw, unscripted emotions that make life extraordinary. My approach
            is cinematic — every frame intentional, every shadow and highlight
            purposeful.
          </p>
          <p className="text-sm leading-relaxed text-white/60 mb-5 font-light">
            From the cobblestone alleys of Santorini to the fog-draped peaks of
            the Swiss Alps, I travel the world to document love stories, corporate
            legacies, and fleeting human moments.
          </p>
          <p className="text-sm leading-relaxed text-white/60 mb-12 font-light">
            My work has appeared in Vogue India, National Geographic, and earned
            international photography awards across three continents.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 pt-10 border-t border-amber-400/15">
            {stats.map((s, i) => (
              <div key={i}>
                <div
                  className="text-4xl font-light text-amber-300"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {s.n}
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-white/40 mt-1">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
