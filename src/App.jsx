import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/layout/Header/Header';
import Footer from './components/layout/Footer/Footer';
import { CustomCursor, ScrollToTop, FloatingBookBtn } from './components/ui/UIExtras';
import './styles/globals.css';

const Home = lazy(() => import('./pages/Home/Home'));
const Gallery = lazy(() => import('./pages/Gallery/Gallery'));
const AboutPage = lazy(() => import('./pages/AboutPage/AboutPage'));

const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-2 border-amber-400/30 border-t-amber-400 rounded-full animate-spin" />
      <p className="text-[10px] tracking-[0.4em] uppercase text-amber-400/60">Loading</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden cursor-none">
        {/* Custom cursor — hidden on touch devices */}
        <div className="hidden lg:block">
          <CustomCursor />
        </div>

        <Header />

        <main>
          <Suspense fallback={<Loader />}>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/about" element={<AboutPage />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer />
        <ScrollToTop />
        <FloatingBookBtn />
      </div>
    </Router>
  );
}

export default App;
