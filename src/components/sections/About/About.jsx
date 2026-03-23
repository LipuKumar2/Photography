// src/components/sections/About/About.jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Camera, Heart, Users, Calendar, MapPin } from 'lucide-react';
import GlassCard from '../../ui/GlassCard';
import AnimatedText from '../../ui/AnimatedText';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { value: '10+', label: 'Years Experience', icon: <Calendar />, color: 'from-gold/20 to-transparent' },
    { value: '500+', label: 'Projects Completed', icon: <Camera />, color: 'from-gold/20 to-transparent' },
    { value: '50+', label: 'Awards Won', icon: <Award />, color: 'from-gold/20 to-transparent' },
    { value: '1000+', label: 'Happy Clients', icon: <Heart />, color: 'from-gold/20 to-transparent' },
  ];

  const achievements = [
    'International Photography Award Winner 2023',
    'Featured in Vogue India',
    'Wedding Photographer of the Year 2022',
    'Published in National Geographic',
  ];

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" />
      
      <div ref={ref} className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Portrait Image with Animation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="relative z-10 overflow-hidden rounded-3xl">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5 }}
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000"
                alt="Abhilash - Photographer"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
            
            {/* Decorative Rings */}
            <div className="absolute -inset-4 border-2 border-gold/20 rounded-3xl group-hover:border-gold/40 transition-all duration-500" />
            <div className="absolute -inset-8 border border-gold/10 rounded-3xl" />
            
            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -bottom-6 -right-6 bg-gradient-gold text-black p-4 rounded-2xl shadow-2xl"
            >
              <div className="text-center">
                <div className="text-3xl font-bold">10+</div>
                <div className="text-xs">Years</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold font-semibold tracking-wider uppercase text-sm mb-4 inline-block">
                The Visionary Behind the Lens
              </span>
              
              <AnimatedText
                text="Crafting Visual"
                type="word"
                className="text-4xl md:text-5xl font-display font-bold mb-2"
              />
              <AnimatedText
                text="Masterpieces"
                type="word"
                delay={0.2}
                className="text-4xl md:text-5xl font-display font-bold mb-6 gradient-text"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-gray-400 text-lg mb-6 leading-relaxed"
            >
              With over a decade of experience in the photography industry, I've dedicated my life to 
              capturing the raw emotions and beautiful moments that make life extraordinary. My approach 
              blends technical precision with artistic intuition, creating images that tell compelling stories.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="text-gray-400 mb-8 leading-relaxed"
            >
              Based in New York, I travel worldwide to document love stories, corporate events, and 
              personal milestones. My work has been featured in numerous publications, and I've had the 
              privilege of working with clients from all walks of life.
            </motion.p>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="mb-8"
            >
              <h3 className="text-gold font-semibold mb-4 flex items-center gap-2">
                <Award size={20} />
                Recent Achievements
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    className="flex items-center gap-2 text-sm text-gray-400"
                  >
                    <div className="w-1.5 h-1.5 bg-gold rounded-full" />
                    {achievement}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => (
                <GlassCard key={index} className="text-center p-4" hoverEffect={false}>
                  <div className="text-gold mb-2 flex justify-center">{stat.icon}</div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </GlassCard>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Location & Travel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin size={20} className="text-gold" />
                <span>Based in New York, USA</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Users size={20} className="text-gold" />
                <span>Available Worldwide</span>
              </div>
            </div>
            <div className="flex gap-3">
              {['Travel', 'Adventure', 'Storytelling', 'Emotion'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs text-gold border border-gold/30 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;