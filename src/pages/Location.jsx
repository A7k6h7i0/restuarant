import { motion } from 'framer-motion';

const Location = () => {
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
            Find <span className="text-brand-gold italic">Us</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Located in the heart of the Epicurean District.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-8 rounded-sm text-center"
          >
            <h3 className="text-xl font-serif mb-4 text-brand-gold">Address</h3>
            <p className="text-gray-300 leading-relaxed">
              123 Culinary Blvd<br />
              Epicurean District<br />
              New York, NY 10001
            </p>
            <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="inline-block mt-6 border-b border-brand-gold text-brand-gold uppercase text-xs tracking-widest pb-1 hover:text-white hover:border-white transition-colors">
              Get Directions
            </a>
          </motion.div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-8 rounded-sm text-center"
          >
            <h3 className="text-xl font-serif mb-4 text-brand-gold">Hours</h3>
            <div className="text-gray-300 space-y-2">
              <p>Mon - Thu: 5:30 PM - 10:30 PM</p>
              <p>Fri - Sat: 5:00 PM - 11:30 PM</p>
              <p>Sun: 5:00 PM - 10:00 PM</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-8 rounded-sm text-center"
          >
            <h3 className="text-xl font-serif mb-4 text-brand-gold">Parking</h3>
            <p className="text-gray-300 leading-relaxed">
              Complimentary valet parking is available for all dinner guests. Self-parking is located behind the building.
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="h-[500px] w-full rounded-sm overflow-hidden border border-white/10 relative"
        >
          {/* Custom styled map placeholder, in real app use Google Maps iframe */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(80%)' }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Location;
