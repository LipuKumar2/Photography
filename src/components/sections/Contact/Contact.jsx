import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, CheckCircle } from 'lucide-react';

const CONTACT_INFO = [
  { icon: '✉', label: 'Email', value: 'hello@abhilashphotography.com' },
  { icon: '☎', label: 'Phone', value: '+1 (555) 123-4567' },
  { icon: '◎', label: 'Studio', value: 'New York, NY 10001 · Worldwide' },
  { icon: '⏱', label: 'Hours', value: 'Mon–Fri 9am–6pm · Sat 10am–4pm' },
];

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', service: '', message: '' });

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1800));
    setSubmitting(false);
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', date: '', service: '', message: '' }); }, 4000);
  };

  const inputCls = "w-full bg-white/[0.04] border border-white/10 text-white px-5 py-3.5 text-sm font-light outline-none focus:border-amber-500 transition-colors duration-300 placeholder:text-white/25";

  return (
    <section id="contact" className="bg-[#1c1c1c] py-32 px-6 md:px-16 lg:px-24">
      <div ref={ref} className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">

        {/* Left — Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[10px] tracking-[0.5em] uppercase text-amber-400 block mb-4">Get In Touch</span>
          <h2 className="text-5xl md:text-6xl font-light text-white mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Let's Create <em className="text-amber-300 not-italic">Together</em>
          </h2>
          <p className="text-sm text-white/40 font-light leading-relaxed mb-14">
            Ready to capture something extraordinary? Reach out and let's discuss how we can bring your vision to life.
          </p>

          <div className="space-y-8 mb-14">
            {CONTACT_INFO.map(c => (
              <div key={c.label} className="flex gap-5 items-start">
                <div className="w-11 h-11 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0 text-base">
                  {c.icon}
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/35 mb-1">{c.label}</p>
                  <p className="text-sm text-white/70 font-light">{c.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div className="flex gap-3">
            {['IG', 'FB', 'PI', 'LI', 'YT'].map(s => (
              <a
                key={s}
                href="#"
                className="w-10 h-10 border border-white/15 flex items-center justify-center text-xs text-white/40 hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
              >
                {s}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right — Form */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-white/35 block mb-2">Your Name</label>
                <input name="name" type="text" value={form.name} onChange={handleChange}
                  placeholder="Jane & John Doe" required className={inputCls} />
              </div>
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-white/35 block mb-2">Email Address</label>
                <input name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="hello@example.com" required className={inputCls} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-white/35 block mb-2">Phone Number</label>
                <input name="phone" type="tel" value={form.phone} onChange={handleChange}
                  placeholder="+1 (555) 000-0000" className={inputCls} />
              </div>
              <div>
                <label className="text-[10px] tracking-[0.2em] uppercase text-white/35 block mb-2">Event Date</label>
                <input name="date" type="date" value={form.date} onChange={handleChange} className={inputCls} />
              </div>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-white/35 block mb-2">Service</label>
              <select name="service" value={form.service} onChange={handleChange} required
                className={inputCls + " appearance-none"}>
                <option value="">Select a service...</option>
                <option>Wedding Photography</option>
                <option>Portrait Session</option>
                <option>Commercial Shoot</option>
                <option>Premium Package</option>
                <option>Custom Enquiry</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] tracking-[0.2em] uppercase text-white/35 block mb-2">Your Message</label>
              <textarea name="message" rows={5} value={form.message} onChange={handleChange}
                placeholder="Tell me about your vision, location, and anything special you'd like to capture..."
                className={inputCls + " resize-y"} />
            </div>

            <button
              type="submit"
              disabled={submitting || submitted}
              className={`w-full py-4 text-xs tracking-[0.25em] uppercase font-medium flex items-center justify-center gap-3 transition-all duration-300 ${
                submitted
                  ? 'bg-green-600 text-white'
                  : 'bg-amber-500 text-black hover:bg-amber-400'
              }`}
            >
              {submitted ? (
                <><CheckCircle size={16} /> Message Sent — We'll be in touch!</>
              ) : submitting ? (
                <><span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Sending...</>
              ) : (
                <><Send size={14} /> Send Message</>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
