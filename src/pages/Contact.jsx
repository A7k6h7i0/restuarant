import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 min-h-screen bg-brand-dark"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4"
          >
            Get in <span className="text-brand-gold italic">Touch</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            For reservations, private dining inquiries, or simply to say hello.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center shrink-0">
                <MapPin className="text-brand-gold" />
              </div>
              <div>
                <h3 className="text-xl font-serif mb-2">Location</h3>
                <p className="text-gray-400 leading-relaxed">
                  123 Culinary Blvd,<br />
                  Epicurean District,<br />
                  New York, NY 10001
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center shrink-0">
                <Clock className="text-brand-gold" />
              </div>
              <div>
                <h3 className="text-xl font-serif mb-2">Hours</h3>
                <div className="text-gray-400 space-y-1">
                  <p>Mon - Thu: 5:30 PM - 10:30 PM</p>
                  <p>Fri - Sat: 5:00 PM - 11:30 PM</p>
                  <p>Sun: 5:00 PM - 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center shrink-0">
                <Phone className="text-brand-gold" />
              </div>
              <div>
                <h3 className="text-xl font-serif mb-2">Reservations</h3>
                <p className="text-gray-400">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 rounded-full border border-brand-gold/30 flex items-center justify-center shrink-0">
                <Mail className="text-brand-gold" />
              </div>
              <div>
                <h3 className="text-xl font-serif mb-2">Email</h3>
                <p className="text-gray-400">reservations@lumiere.com</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-8 md:p-10 rounded-sm"
          >
            <h3 className="text-2xl font-serif mb-8">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-brand-gold text-white transition-colors" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-brand-gold text-white transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Subject</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-brand-gold text-white transition-colors" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2">Message</label>
                <textarea rows="4" className="w-full bg-transparent border-b border-white/20 pb-2 focus:outline-none focus:border-brand-gold text-white transition-colors resize-none"></textarea>
              </div>
              <button type="button" className="bg-brand-gold text-brand-dark px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-white transition-colors">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;
