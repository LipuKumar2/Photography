// src/components/layout/Footer/Footer.jsx
import { motion } from 'framer-motion';
import { Camera, Instagram, Facebook, Twitter, Linkedin, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { SOCIAL_LINKS } from '../../../constants/data';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    explore: ['Portfolio', 'About', 'Services', 'Testimonials'],
    support: ['FAQ', 'Privacy Policy', 'Terms of Service', 'Contact'],
    contact: [
      { icon: <Mail size={18} />, text: 'hello@abhilashphotography.com', link: 'mailto:hello@abhilashphotography.com' },
      { icon: <Phone size={18} />, text: '+1 (555) 123-4567', link: 'tel:+15551234567' },
      { icon: <MapPin size={18} />, text: 'New York, NY 10001', link: '#' }
    ]
  };

  return (
    <footer className="relative bg-gradient-dark border-t border-white/10 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" />
      
      <div className="relative container mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <Camera className="text-gold" size={32} />
              <span className="text-2xl font-display font-bold">
                Abhilash<span className="text-gold">.</span>
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Capturing life's most precious moments through a cinematic lens. Creating timeless visual stories that last forever.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="glass-morphism p-2 rounded-full hover:bg-gold/20 transition-all duration-300"
                >
                  {social.icon === 'Instagram' && <Instagram size={20} className="text-gray-400 hover:text-gold" />}
                  {social.icon === 'Facebook' && <Facebook size={20} className="text-gray-400 hover:text-gold" />}
                  {social.icon === 'Twitter' && <Twitter size={20} className="text-gray-400 hover:text-gold" />}
                  {social.icon === 'LinkedIn' && <Linkedin size={20} className="text-gray-400 hover:text-gold" />}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Explore Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-gold">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link, index) => (
                <li key={index}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-gold">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-gray-400 hover:text-gold transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-6 text-gold">Get in Touch</h3>
            <ul className="space-y-4">
              {footerLinks.contact.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors duration-300 group"
                  >
                    <span className="text-gold group-hover:scale-110 transition-transform">
                      {item.icon}
                    </span>
                    <span className="text-sm">{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-sm text-gray-500">
            © 2024 Abhilash Photography. All rights reserved. | Crafted with ❤️ for visual storytelling
          </p>
          
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -5 }}
            whileTap={{ scale: 0.95 }}
            className="glass-morphism p-3 rounded-full hover:bg-gold/20 transition-all duration-300 group"
          >
            <ArrowUp size={20} className="text-gold group-hover:scale-110 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;