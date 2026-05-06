import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full"
    >
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Restaurant Interior" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-brand-gold uppercase tracking-[0.3em] text-sm md:text-base mb-6 font-medium"
          >
            A Culinary Masterpiece
          </motion.p>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 leading-tight"
          >
            Taste the <br/><span className="italic text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-yellow-200">Extraordinary</span>
          </motion.h1>
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link to="/menu" className="group flex items-center gap-3 bg-brand-gold text-brand-dark px-8 py-4 rounded-sm uppercase tracking-widest text-sm font-semibold hover:bg-white transition-colors w-full sm:w-auto justify-center">
              View Menu
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/contact" className="px-8 py-4 border border-white/30 text-white uppercase tracking-widest text-sm font-medium hover:border-brand-gold hover:text-brand-gold transition-colors w-full sm:w-auto justify-center backdrop-blur-sm">
              Book Table
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-brand-dark">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
              Where Every Bite is a <span className="text-brand-gold italic">Story</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-8 text-lg">
              At Lumière, we believe that dining is an immersive experience. Our culinary team orchestrates flavors, textures, and aromas to create unforgettable moments. We source the finest seasonal ingredients locally and globally to bring artistry to every plate.
            </p>
            <img src="https://signature.png" alt="Chef Signature" className="h-12 opacity-50 filter invert" />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-brand-gold/30 z-0 translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Plating" 
              className="relative z-10 w-full h-[500px] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
