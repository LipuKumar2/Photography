// src/components/sections/Services/Services.jsx
import { motion } from 'framer-motion';
import { Camera, Video, Palette, Star, Heart, Clock, Users, Sparkles } from 'lucide-react';
import ServiceCard from './ServiceCard';
import AnimatedText from '../../ui/AnimatedText';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <Camera size={32} />,
      title: 'Portrait Photography',
      price: '$1,200',
      duration: '2-3 hours',
      features: [
        '2-hour professional session',
        '50+ high-resolution edited photos',
        'Private online gallery',
        'Print release & rights',
        'Professional retouching',
        'Location scouting'
      ],
      description: 'Professional portrait sessions that capture your unique personality and style. Perfect for personal branding, family portraits, or creative editorial work.',
      popular: false,
      color: 'from-gold/20 to-transparent'
    },
    {
      id: 2,
      icon: <Heart size={32} />,
      title: 'Wedding Coverage',
      price: '$4,500',
      duration: 'Full day',
      features: [
        '10+ hours of coverage',
        'Two professional photographers',
        '500+ edited photos',
        'Premium leather album',
        'Same-day previews',
        'Engagement session included'
      ],
      description: 'Complete wedding day coverage with cinematic storytelling. Every moment, from preparation to reception, captured beautifully.',
      popular: true,
      color: 'from-gold/30 to-transparent'
    },
    {
      id: 3,
      icon: <Video size={32} />,
      title: 'Commercial Shoot',
      price: '$2,800',
      duration: '4-6 hours',
      features: [
        'Concept development',
        'Studio or on-location',
        'Product photography',
        'Brand assets package',
        'Commercial rights',
        'Fast turnaround'
      ],
      description: 'Professional commercial photography for brands, products, and businesses. Elevate your brand with stunning visuals.',
      popular: false,
      color: 'from-gold/20 to-transparent'
    },
    {
      id: 4,
      icon: <Sparkles size={32} />,
      title: 'Premium Package',
      price: '$6,500',
      duration: 'Flexible',
      features: [
        'All-day coverage',
        'Cinematic video highlight',
        'Premium prints & album',
        'Drone photography',
        'Same-day edits',
        'Priority delivery'
      ],
      description: 'The ultimate experience combining photography and videography. Perfect for luxury weddings and exclusive events.',
      popular: false,
      color: 'from-gold/25 to-transparent'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" />
      <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold tracking-wider uppercase text-sm mb-4 inline-block">
            Investment
          </span>
          
          <AnimatedText
            text="Premium Services"
            type="word"
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          />
          
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Choose from our carefully curated packages, each designed to provide
            exceptional value and unforgettable experiences
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>

        {/* Additional Services Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-16 p-8 glass-morphism rounded-3xl"
        >
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <Clock className="text-gold" size={32} />
              <div>
                <h3 className="text-xl font-semibold mb-1">Custom Packages Available</h3>
                <p className="text-gray-400">Tailored to your specific needs and budget</p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gradient-gold text-black font-semibold rounded-full"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Request Custom Quote
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;