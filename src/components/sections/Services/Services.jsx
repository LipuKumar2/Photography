import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check } from 'lucide-react';

const PACKAGES = [
  {
    icon: '◈',
    name: 'Portrait Session',
    price: '$1,200',
    dur: '2–3 Hours',
    features: ['50+ edited photos', 'Private gallery', 'Print rights', 'Professional retouching', 'Location scouting'],
    featured: false,
  },
  {
    icon: '◆',
    name: 'Wedding Coverage',
    price: '$4,500',
    dur: 'Full Day',
    features: ['10+ hours coverage', 'Two photographers', '500+ edited photos', 'Premium leather album', 'Engagement session'],
    featured: true,
    popular: 'Most Popular',
  },
  {
    icon: '◉',
    name: 'Commercial',
    price: '$2,800',
    dur: '4–6 Hours',
    features: ['Concept development', 'Studio or on-location', 'Brand assets package', 'Commercial rights', 'Fast turnaround'],
    featured: false,
  },
  {
    icon: '✦',
    name: 'Premium Package',
    price: '$6,500',
    dur: 'Flexible',
    features: ['All-day coverage', 'Cinematic video highlight', 'Drone photography', 'Premium album', 'Priority delivery'],
    featured: false,
  },
];

const Services = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="services" className="bg-[#1c1c1c] py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-amber-400 block mb-4">Investment</span>
          <h2 className="text-5xl md:text-6xl font-light text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Premium <em className="text-amber-300 not-italic">Packages</em>
          </h2>
          <p className="text-sm text-white/40 max-w-lg mx-auto mt-4 font-light">
            Carefully curated experiences designed to deliver unforgettable visual narratives
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-amber-400/10">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative p-10 flex flex-col transition-colors duration-400 group ${
                pkg.featured
                  ? 'bg-gradient-to-b from-[#1a1400] to-[#0f0d00] border-t-2 border-amber-500'
                  : 'bg-[#1c1c1c] hover:bg-[#1a1a1a]'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-amber-500 text-black text-[9px] tracking-widest uppercase px-4 py-1.5 font-medium">
                  {pkg.popular}
                </div>
              )}

              <div className="text-2xl text-amber-400 mb-7">{pkg.icon}</div>
              <h3 className="text-2xl font-light text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {pkg.name}
              </h3>
              <div className="text-4xl font-light text-amber-300 mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {pkg.price}
                <span className="text-sm text-white/30 font-light ml-1">/ session</span>
              </div>
              <div className="text-[10px] tracking-widest uppercase text-white/30 mb-8">{pkg.dur}</div>

              <ul className="flex-1 space-y-2.5 mb-9">
                {pkg.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-xs text-white/55 font-light">
                    <Check size={12} className="text-amber-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-3.5 text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                  pkg.featured
                    ? 'bg-amber-500 text-black hover:bg-amber-400'
                    : 'border border-amber-400/30 text-amber-400 hover:bg-amber-400 hover:text-black'
                }`}
              >
                Book This Package
              </button>
            </motion.div>
          ))}
        </div>

        {/* Custom Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-px p-8 bg-[#111] flex flex-wrap items-center justify-between gap-6 border-t border-amber-400/10"
        >
          <div>
            <p className="text-white text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Need something custom?
            </p>
            <p className="text-white/40 text-xs mt-1 font-light tracking-wide">
              Every story is unique — let's build the perfect package for yours.
            </p>
          </div>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-3.5 bg-amber-500 text-black text-xs tracking-[0.2em] uppercase hover:bg-amber-400 transition-all duration-300"
          >
            Request Custom Quote
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
