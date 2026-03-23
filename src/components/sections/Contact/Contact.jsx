// src/components/sections/Contact/Contact.jsx
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';
import ContactForm from './ContactForm';
import AnimatedText from '../../ui/AnimatedText';

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'hello@abhilashphotography.com',
      link: 'mailto:hello@abhilashphotography.com',
      color: 'hover:bg-blue-500/10'
    },
    {
      icon: <Phone size={24} />,
      title: 'Phone',
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
      color: 'hover:bg-green-500/10'
    },
    {
      icon: <MessageCircle size={24} />,
      title: 'WhatsApp',
      value: '+1 (555) 123-4567',
      link: 'https://wa.me/15551234567',
      color: 'hover:bg-green-600/10'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Location',
      value: 'New York, NY 10001',
      link: '#',
      color: 'hover:bg-red-500/10'
    }
  ];

  const socialLinks = [
    { icon: <Instagram size={24} />, name: 'Instagram', url: 'https://instagram.com', color: 'hover:bg-pink-500/10' },
    { icon: <Facebook size={24} />, name: 'Facebook', url: 'https://facebook.com', color: 'hover:bg-blue-600/10' },
    { icon: <Twitter size={24} />, name: 'Twitter', url: 'https://twitter.com', color: 'hover:bg-blue-400/10' },
    { icon: <Linkedin size={24} />, name: 'LinkedIn', url: 'https://linkedin.com', color: 'hover:bg-blue-700/10' }
  ];

  const businessHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold font-semibold tracking-wider uppercase text-sm mb-4 inline-block">
            Get In Touch
          </span>
          
          <AnimatedText
            text="Let's Create Together"
            type="word"
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          />
          
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Ready to capture your special moments? Reach out and let's discuss
            how we can bring your vision to life
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ContactForm />

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`glass-morphism rounded-2xl p-6 text-center transition-all duration-300 ${info.color}`}
                >
                  <div className="text-gold mb-3 flex justify-center">{info.icon}</div>
                  <h3 className="text-sm text-gray-400 mb-1">{info.title}</h3>
                  <p className="text-white text-sm font-medium">{info.value}</p>
                </motion.a>
              ))}
            </div>

            {/* Business Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-morphism rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-gold" size={24} />
                <h3 className="text-xl font-semibold">Business Hours</h3>
              </div>
              <div className="space-y-2">
                {businessHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-400">{schedule.day}</span>
                    <span className="text-white">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-morphism rounded-2xl p-6"
            >
              <h3 className="text-xl font-semibold mb-4">Follow the Journey</h3>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    className={`glass-morphism p-3 rounded-full transition-all duration-300 ${social.color}`}
                  >
                    <span className="text-gold">{social.icon}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl overflow-hidden"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290355!2d-74.00369368400567!3d40.71312937933072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a316bb7e8ed%3A0xb1acd7e8c3d2b6a!2sNew%20York%2C%20NY%2010001%2C%20USA!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;