import { motion } from 'framer-motion';
import Hero from '../../components/sections/Hero/Hero';
import About from '../../components/sections/About/About';
import Portfolio from '../../components/sections/Portfolio/Portfolio';
import Services from '../../components/sections/Services/Services';
import Testimonials from '../../components/sections/Testimonials/Testimonials';
import Contact from '../../components/sections/Contact/Contact';

const Home = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    <Hero />
    <About />
    <Portfolio />
    <Services />
    <Testimonials />
    <Contact />
  </motion.div>
);

export default Home;
