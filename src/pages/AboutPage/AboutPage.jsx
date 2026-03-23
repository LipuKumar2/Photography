// src/pages/AboutPage/AboutPage.jsx
import { motion } from 'framer-motion';
import { Camera, Award, Heart, Users, MapPin, Calendar, Clock, Coffee } from 'lucide-react';
import { SectionTitle, ImageLoader } from '../../components/common';
import { ParallaxSection } from '../../components/ui';

const AboutPage = () => {
  const stats = [
    { value: '10+', label: 'Years Experience', icon: <Calendar />, color: 'from-gold/20 to-transparent' },
    { value: '500+', label: 'Projects Completed', icon: <Camera />, color: 'from-gold/20 to-transparent' },
    { value: '50+', label: 'Awards Won', icon: <Award />, color: 'from-gold/20 to-transparent' },
    { value: '1000+', label: 'Happy Clients', icon: <Heart />, color: 'from-gold/20 to-transparent' },
  ];

  const philosophyPoints = [
    {
      icon: <Camera />,
      title: 'Authenticity',
      description: 'I believe in capturing genuine moments that reflect true emotions and personalities.'
    },
    {
      icon: <Heart />,
      title: 'Emotion',
      description: 'Every photograph should tell a story and evoke feelings that last a lifetime.'
    },
    {
      icon: <Users />,
      title: 'Connection',
      description: 'Building genuine relationships with clients to understand their unique vision.'
    },
    {
      icon: <Coffee />,
      title: 'Dedication',
      description: 'Going above and beyond to ensure every detail is captured perfectly.'
    }
  ];

  const achievements = [
    {
      year: '2023',
      title: 'International Photography Award',
      description: 'Winner - Wedding Photography Category',
      icon: <Award />
    },
    {
      year: '2022',
      title: 'Featured in Vogue India',
      description: 'Editorial spread on contemporary wedding photography',
      icon: <Award />
    },
    {
      year: '2021',
      title: 'Wedding Photographer of the Year',
      description: 'Recognized for excellence in wedding photography',
      icon: <Award />
    },
    {
      year: '2020',
      title: 'National Geographic Feature',
      description: 'Published in the "Best of Travel" edition',
      icon: <Award />
    }
  ];

  const clientLove = [
    {
      name: 'Sarah & Michael',
      text: 'Abhilash captured our wedding day perfectly. Every photo tells a story, and we\'ll cherish these memories forever.',
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=200'
    },
    {
      name: 'Emma Johnson',
      text: 'The most talented photographer I\'ve ever worked with. His attention to detail and creative vision is unmatched.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200'
    },
    {
      name: 'David Chen',
      text: 'Professional, creative, and genuinely passionate about his work. Highly recommended!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200'
    }
  ];

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen pt-24"
    >
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[500px] overflow-hidden">
        <ParallaxSection
          bgImage="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=2000"
          speed={0.3}
          overlay={true}
          overlayOpacity={0.6}
        >
          <div className="h-full flex items-center justify-center text-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl font-display font-bold mb-6"
              >
                The Story Behind
                <br />
                <span className="gradient-text">The Lens</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-300 max-w-2xl mx-auto px-4"
              >
                A journey of passion, creativity, and capturing life's most beautiful moments
              </motion.p>
            </div>
          </div>
        </ParallaxSection>
      </div>

      {/* Introduction */}
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <SectionTitle
                subtitle="Who I Am"
                title="Capturing Moments, Creating Memories"
                description="With over a decade of experience in photography, I've dedicated my life to capturing the raw emotions and beautiful moments that make life extraordinary."
                align="left"
                withDecoration={false}
              />
              <div className="mt-6 space-y-4 text-gray-400">
                <p>
                  My journey began in the streets of New York, where I discovered my passion for 
                  storytelling through photography. What started as a hobby quickly evolved into 
                  a calling, leading me to document stories across the globe.
                </p>
                <p>
                  Today, I'm honored to work with incredible clients who trust me to capture 
                  their most precious moments. From intimate weddings to high-profile commercial 
                  projects, every assignment is approached with the same dedication to excellence 
                  and artistic vision.
                </p>
                <p>
                  When I'm not behind the camera, you'll find me exploring new cities, mentoring 
                  aspiring photographers, or planning my next adventure. Life is a beautiful story, 
                  and I'm grateful to be its documentarian.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden">
                <ImageLoader
                  src="https://images.unsplash.com/photo-1554080353-a576cf803bda?auto=format&fit=crop&w=800"
                  alt="Abhilash working"
                  className="w-full h-[500px]"
                  objectFit="cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              
              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, type: 'spring' }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -right-6 bg-gradient-gold text-black p-4 rounded-2xl shadow-2xl"
              >
                <div className="text-center">
                  <div className="text-3xl font-bold">10+</div>
                  <div className="text-xs">Years of Excellence</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-dark py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-gold mb-3 flex justify-center">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="My Philosophy"
            title="What Drives My Passion"
            description="Every photograph I take is guided by core principles that shape my artistic vision"
            align="center"
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {philosophyPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-morphism rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-gold mb-4 flex justify-center">{point.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{point.title}</h3>
                <p className="text-gray-400 text-sm">{point.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Journey Timeline */}
      <div className="bg-charcoal-950/50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <SectionTitle
            subtitle="Journey"
            title="Milestones & Achievements"
            description="A timeline of memorable moments and recognition along the way"
            align="center"
          />

          <div className="relative mt-16">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-gold hidden md:block" />
            
            <div className="space-y-12">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex flex-col md:flex-row ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } items-center gap-8`}
                >
                  <div className="flex-1">
                    <div className={`glass-morphism rounded-2xl p-6 ${
                      index % 2 === 0 ? 'md:text-right' : 'md:text-left'
                    }`}>
                      <div className="text-gold mb-2">{achievement.year}</div>
                      <h3 className="text-xl font-semibold mb-2">{achievement.title}</h3>
                      <p className="text-gray-400">{achievement.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-gradient-gold rounded-full flex items-center justify-center shadow-lg">
                      {achievement.icon}
                    </div>
                  </div>
                  
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Client Love Section */}
      <div className="section-padding">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            subtitle="Client Love"
            title="What They Say"
            description="Hear from the amazing people I've had the pleasure of working with"
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {clientLove.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-morphism rounded-2xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={client.image}
                    alt={client.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold">{client.name}</h4>
                    <div className="flex gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-400 italic">"{client.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000"
            alt="CTA Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-gold/20 backdrop-blur-sm" />
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center px-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-6"
          >
            Ready to Create Something Beautiful?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-200 mb-8"
          >
            Let's collaborate and bring your vision to life
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gradient-gold text-black font-semibold rounded-full shadow-xl shadow-gold/30 hover:shadow-gold/50 transition-all duration-300"
          >
            Start Your Journey
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;