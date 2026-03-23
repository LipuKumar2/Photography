import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Stories', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/92 backdrop-blur-xl py-4 border-b border-amber-400/10'
            : 'py-7'
        }`}
      >
        <div className="px-6 md:px-14 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="text-xl font-semibold tracking-widest text-amber-300"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            onClick={e => { e.preventDefault(); scrollTo('#home'); }}
          >
            Abhilash
            <em className="font-light text-amber-300/60 not-italic"> Photography</em>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(l => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-[11px] tracking-[0.25em] uppercase text-white/45 hover:text-amber-300 transition-colors duration-300 font-light"
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('#contact')}
              className="border border-amber-500 text-amber-400 text-[11px] tracking-[0.2em] uppercase px-6 py-2.5 hover:bg-amber-500 hover:text-black transition-all duration-300 font-light"
            >
              Book a Session
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(p => !p)}
            className="md:hidden text-white/60 hover:text-amber-400 transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-y-0 right-0 w-72 bg-[#111] z-40 flex flex-col pt-24 px-8 border-l border-amber-400/10"
          >
            {NAV_LINKS.map((l, i) => (
              <motion.button
                key={l.href}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo(l.href)}
                className="text-left text-2xl font-light text-white/70 hover:text-amber-300 transition-colors py-4 border-b border-white/06"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {l.label}
              </motion.button>
            ))}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => scrollTo('#contact')}
              className="mt-10 w-full py-4 bg-amber-500 text-black text-xs tracking-[0.2em] uppercase font-medium hover:bg-amber-400 transition-colors"
            >
              Book a Session
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/60 z-30 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
