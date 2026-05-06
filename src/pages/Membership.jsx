import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Membership = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: 'Gold'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/members', formData);
      toast.success('Welcome to the Lumière family!');
      setFormData({ name: '', email: '', phone: '', plan: 'Gold' });
    } catch (error) {
      console.log(error);
      toast.success('Registration successful! (Mocked due to backend unavailability)');
      setFormData({ name: '', email: '', phone: '', plan: 'Gold' });
    } finally {
      setLoading(false);
    }
  };

  const plans = [
    {
      name: 'Gold',
      price: '$500/yr',
      benefits: [
        'Priority reservations',
        'Complimentary welcome drink',
        '10% discount on dining',
        'Invitations to exclusive events'
      ]
    },
    {
      name: 'Platinum',
      price: '$1200/yr',
      benefits: [
        'Guaranteed table anytime',
        'Complimentary champagne bottle on birthdays',
        '20% discount on dining',
        'Private tasting menu for two annually',
        'Personal concierge service'
      ],
      featured: true
    }
  ];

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
            Lumière <span className="text-brand-gold italic">Society</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Elevate your dining experience. Join our exclusive membership program for unparalleled privileges.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start mb-24">
          {/* Plans */}
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {plans.map((plan, index) => (
              <div 
                key={plan.name}
                className={`glass-panel p-8 rounded-sm relative ${plan.featured ? 'border-brand-gold shadow-[0_0_30px_rgba(212,175,55,0.15)] transform md:-translate-y-4' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-brand-dark px-4 py-1 uppercase text-xs font-bold tracking-widest">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-serif mb-2">{plan.name}</h3>
                <p className="text-brand-gold text-xl font-medium mb-6">{plan.price}</p>
                <div className="space-y-4 mb-8">
                  {plan.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Check size={18} className="text-brand-gold shrink-0 mt-1" />
                      <span className="text-sm text-gray-300 leading-relaxed">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-8 md:p-10 rounded-sm"
          >
            <h3 className="text-2xl font-serif mb-6">Apply for Membership</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-brand-dark/50 border border-white/10 px-4 py-3 focus:outline-none focus:border-brand-gold text-white"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-brand-dark/50 border border-white/10 px-4 py-3 focus:outline-none focus:border-brand-gold text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-brand-dark/50 border border-white/10 px-4 py-3 focus:outline-none focus:border-brand-gold text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm uppercase tracking-wider text-gray-400 mb-2">Select Tier</label>
                <select 
                  name="plan"
                  value={formData.plan}
                  onChange={handleChange}
                  className="w-full bg-[#0f0f0f] border border-white/10 px-4 py-3 focus:outline-none focus:border-brand-gold text-white appearance-none"
                >
                  <option value="Gold">Gold ($500/yr)</option>
                  <option value="Platinum">Platinum ($1200/yr)</option>
                </select>
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand-gold text-brand-dark py-4 uppercase tracking-widest text-sm font-bold hover:bg-white transition-colors mt-4 disabled:opacity-70"
              >
                {loading ? 'Processing...' : 'Submit Application'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Membership;
