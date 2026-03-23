import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Calendar } from 'lucide-react';

/* ── Custom Cursor ── */
export const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const [hovering, setHovering] = useState(false);
  let rx = 0, ry = 0;

  useEffect(() => {
    let mx = 0, my = 0;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = mx + 'px';
        cursorRef.current.style.top = my + 'px';
      }
    };

    const animate = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = rx + 'px';
        ringRef.current.style.top = ry + 'px';
      }
      requestAnimationFrame(animate);
    };

    const onEnter = (e) => {
      if (e.target.closest('a, button')) setHovering(true);
    };
    const onLeave = () => setHovering(false);

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);
    animate();

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <>
      {/* Dot */}
      <div
        ref={cursorRef}
        className={`fixed z-[9999] pointer-events-none rounded-full bg-amber-400 mix-blend-difference transition-all duration-200 -translate-x-1/2 -translate-y-1/2 top-0 left-0 ${
          hovering ? 'w-4 h-4' : 'w-2.5 h-2.5'
        }`}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className={`fixed z-[9998] pointer-events-none rounded-full border border-amber-400/50 -translate-x-1/2 -translate-y-1/2 top-0 left-0 transition-all duration-300 ${
          hovering ? 'w-14 h-14 border-amber-400' : 'w-9 h-9'
        }`}
      />
    </>
  );
};

/* ── Scroll To Top ── */
export const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-9 left-9 z-50 w-12 h-12 border border-amber-500/35 text-amber-400 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all duration-300"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

/* ── Floating Book Button ── */
export const FloatingBookBtn = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="fixed bottom-9 right-9 z-50 w-14 h-14 bg-amber-500 text-black rounded-full flex items-center justify-center shadow-[0_8px_32px_rgba(201,168,76,0.4)] hover:bg-amber-400 transition-colors duration-300"
          aria-label="Book a session"
        >
          <Calendar size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};
