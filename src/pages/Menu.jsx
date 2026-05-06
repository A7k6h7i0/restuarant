import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { mockMenu } from '../utils/mockData';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Starters', 'Main Course', 'Desserts', 'Drinks'];

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/menu');
        if (response.data && response.data.length > 0) {
          setMenuItems(response.data);
        } else {
          setMenuItems(mockMenu);
        }
      } catch (error) {
        console.log('Backend not available, using mock data.');
        setMenuItems(mockMenu);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  const filteredItems = activeCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-32 pb-24 min-h-screen"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-4"
          >
            Culinary <span className="text-brand-gold italic">Selections</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Explore our curated menu featuring the finest ingredients and culinary techniques.
          </motion.p>
        </div>

        {/* Categories */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 uppercase tracking-wider text-xs font-medium ${
                activeCategory === category 
                  ? 'border-brand-gold bg-brand-gold text-brand-dark' 
                  : 'border-white/20 text-gray-400 hover:border-brand-gold hover:text-brand-gold'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Menu Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-12 h-12 border-4 border-brand-gold/30 border-t-brand-gold rounded-full animate-spin"></div>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-12 gap-y-16">
            <AnimatePresence>
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  key={item._id}
                  className="group flex flex-col sm:flex-row gap-6 items-start"
                >
                  <div className="w-full sm:w-32 h-32 shrink-0 overflow-hidden rounded-sm relative">
                    <div className="absolute inset-0 bg-brand-gold/20 group-hover:bg-transparent transition-colors z-10"></div>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-serif text-brand-light group-hover:text-brand-gold transition-colors">{item.name}</h3>
                      <div className="flex-grow border-b border-dashed border-white/20 mx-4"></div>
                      <span className="text-xl text-brand-gold font-medium">${item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed mb-2">{item.description}</p>
                    <span className="text-xs text-brand-gold/60 uppercase tracking-widest">{item.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default Menu;
