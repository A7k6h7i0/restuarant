import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 min-h-screen bg-brand-dark"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="text-brand-gold uppercase tracking-[0.3em] text-sm mb-4">Our Heritage</h4>
            <h1 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              A Legacy of <span className="text-brand-gold italic">Excellence</span>
            </h1>
            <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
              <p>
                Founded in 2010, Lumière began with a simple yet profound vision: to elevate dining into an art form. What started as an intimate 30-seat bistro has evolved into a globally recognized culinary destination.
              </p>
              <p>
                Our philosophy is rooted in respect for ingredients, mastery of technique, and an unwavering commitment to hospitality. Every detail, from the ambient lighting to the custom tableware, is designed to enhance your journey with us.
              </p>
            </div>
          </motion.div>
          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative h-[600px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Restaurant History" 
              className="w-full h-full object-cover rounded-sm grayscale-[30%]"
            />
            <div className="absolute -bottom-8 -left-8 bg-brand-gray p-8 border border-white/10 hidden md:block">
              <p className="text-4xl font-serif text-brand-gold mb-2">15+</p>
              <p className="text-sm uppercase tracking-wider text-gray-400">Years of Perfection</p>
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif mb-4">The <span className="text-brand-gold italic">Masters</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Meet the visionaries behind our extraordinary culinary creations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Alexander V.',
              role: 'Executive Chef',
              image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
              name: 'Isabella M.',
              role: 'Head Sommelier',
              image: 'https://images.unsplash.com/photo-1559564484-e48b3e040ff4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            },
            {
              name: 'Julian R.',
              role: 'Pastry Chef',
              image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
            }
          ].map((member, i) => (
            <motion.div 
              key={member.name}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="h-[400px] overflow-hidden mb-6 relative">
                <div className="absolute inset-0 bg-brand-dark/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <h3 className="text-2xl font-serif text-brand-light mb-1">{member.name}</h3>
              <p className="text-brand-gold text-sm uppercase tracking-widest">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default About;
