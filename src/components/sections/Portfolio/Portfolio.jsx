import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const ALL_PHOTOS = [
  { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80', title: 'Golden Hour Romance', cat: 'wedding', wide: true },
  { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80', title: 'Urban Elegance', cat: 'portrait' },
  { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&q=80', title: 'Misty Mountains', cat: 'nature' },
  { url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=600&q=80', title: 'Beach Ceremony', cat: 'wedding' },
  { url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80', title: 'Ethereal Beauty', cat: 'portrait' },
  { url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80', title: 'Corporate Gala', cat: 'events', wide: true },
  { url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80', title: 'Ancient Forest', cat: 'nature' },
  { url: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&w=600&q=80', title: 'City Lights', cat: 'events' },
  { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80', title: 'Garden Wedding', cat: 'wedding' },
];

const FILTERS = ['all', 'wedding', 'portrait', 'nature', 'events'];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightbox, setLightbox] = useState({ open: false, index: 0 });
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const filtered = activeFilter === 'all' ? ALL_PHOTOS : ALL_PHOTOS.filter(p => p.cat === activeFilter);

  const openLb = (i) => setLightbox({ open: true, index: i });
  const closeLb = () => setLightbox({ open: false, index: 0 });
  const navLb = (dir) => setLightbox(prev => ({ ...prev, index: (prev.index + dir + filtered.length) % filtered.length }));

  return (
    <section id="portfolio" className="bg-[#0a0a0a] py-32 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="flex items-end justify-between mb-16 flex-wrap gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[10px] tracking-[0.5em] uppercase text-amber-400 block mb-4">Featured Work</span>
            <h2 className="text-5xl md:text-6xl font-light text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Visual <em className="text-amber-300 not-italic">Stories</em>
            </h2>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex gap-1 flex-wrap"
          >
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-5 py-2 text-xs tracking-[0.2em] uppercase transition-all duration-300 border-b ${
                  activeFilter === f
                    ? 'text-amber-400 border-amber-400'
                    : 'text-white/40 border-transparent hover:text-amber-400'
                }`}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-0.5"
        >
          <AnimatePresence>
            {filtered.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLb(i)}
                className={`relative overflow-hidden cursor-pointer group ${p.wide ? 'col-span-2' : ''}`}
                style={{ aspectRatio: p.wide ? '16/9' : '4/5' }}
              >
                <img
                  src={p.url}
                  alt={p.title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:brightness-75"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <h3 className="text-white text-lg font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{p.title}</h3>
                  <span className="text-amber-400 text-[10px] tracking-widest uppercase mt-1">{p.cat}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* See More */}
        <div className="mt-16 text-center">
          <button className="px-12 py-4 border border-amber-400/30 text-amber-400 text-xs tracking-[0.25em] uppercase hover:bg-amber-400/10 transition-all duration-300">
            View Full Gallery
          </button>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-[500] flex items-center justify-center"
            onClick={closeLb}
          >
            <button onClick={closeLb} className="absolute top-6 right-8 text-white/60 hover:text-white text-3xl z-10">
              <X size={28} />
            </button>
            <button
              onClick={e => { e.stopPropagation(); navLb(-1); }}
              className="absolute left-6 top-1/2 -translate-y-1/2 border border-white/20 hover:border-amber-400 hover:text-amber-400 text-white w-12 h-12 flex items-center justify-center transition-all z-10"
            >
              <ChevronLeft size={20} />
            </button>
            <img
              src={filtered[lightbox.index]?.url}
              alt={filtered[lightbox.index]?.title}
              className="max-w-[88vw] max-h-[85vh] object-contain"
              onClick={e => e.stopPropagation()}
            />
            <button
              onClick={e => { e.stopPropagation(); navLb(1); }}
              className="absolute right-6 top-1/2 -translate-y-1/2 border border-white/20 hover:border-amber-400 hover:text-amber-400 text-white w-12 h-12 flex items-center justify-center transition-all z-10"
            >
              <ChevronRight size={20} />
            </button>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center" onClick={e => e.stopPropagation()}>
              <h3 className="text-white text-xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {filtered[lightbox.index]?.title}
              </h3>
              <p className="text-amber-400 text-[10px] tracking-widest uppercase mt-2">
                {filtered[lightbox.index]?.cat}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
