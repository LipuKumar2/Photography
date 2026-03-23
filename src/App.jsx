// src/App.jsx
import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Layout components
import { Header, Footer, CustomCursor } from './components/layout';

// UI components
import { ScrollToTop, FloatingButton, Loader } from './components/ui';

// Contexts
import { ThemeProvider, CursorProvider } from './contexts';

// Styles
import './styles/globals.css';
import './App.css';

// Lazy load pages — matches your src/pages/* folder structure
const Home     = lazy(() => import('./pages/Home'));
const Gallery  = lazy(() => import('./pages/Gallery'));
const AboutPage = lazy(() => import('./pages/AboutPage'));

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-black">
    <Loader />
  </div>
);

// Scroll to top on route change
const ScrollToTopWrapper = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return children;
};

// Main content — uses useLocation so must live inside <Router>
const AppContent = () => {
  const location = useLocation();

  return (
    <>
      <CustomCursor />
      <Header />

      <main>
        <AnimatePresence mode="wait">
          <Suspense fallback={<PageLoader />}>
            <Routes location={location} key={location.pathname}>
              <Route path="/"       element={<Home />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/about"  element={<AboutPage />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>

      <Footer />
      <ScrollToTop />
      <FloatingButton />
    </>
  );
};

// Root component
function App() {
  return (
    <Router>
      <ThemeProvider>
        <CursorProvider>
          <div className="relative min-h-screen bg-black text-white overflow-x-hidden">

            {/* Grain texture overlay */}
            <div className="fixed inset-0 bg-noise opacity-5 pointer-events-none z-0" />

            {/* Radial gold glow overlay */}
            <div className="fixed inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent pointer-events-none z-0" />

            {/* App content */}
            <ScrollToTopWrapper>
              <AppContent />
            </ScrollToTopWrapper>

          </div>
        </CursorProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;