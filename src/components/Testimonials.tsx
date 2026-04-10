import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Johnathan Miller",
    company: "TechFlow Systems",
    quote: "The strategic insights provided by CORECORP transformed our operational model completely. We've seen a 40% increase in efficiency within six months.",
    stars: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John"
  },
  {
    name: "Amanda Brooks",
    company: "NextGen Retail",
    quote: "Their cloud migration strategy was flawless. We experienced zero downtime during a transition that we expected would take weeks.",
    stars: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amanda"
  },
  {
    name: "Robert Styles",
    company: "Global Logistics Ltd",
    quote: "Cybersecurity was our biggest concern until we partnered with this team. Their proactive approach gives us true peace of mind.",
    stars: 5,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-gray-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 p-20 opacity-10">
        <Quote size={300} fill="white" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-blue-400 font-bold tracking-wider uppercase text-sm mb-4">Testimonials</h2>
          <h3 className="text-4xl font-bold mb-6">What Our Partners Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-gray-800/50 backdrop-blur-sm p-10 rounded-3xl border border-gray-700/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} size={18} fill="#3b82f6" className="text-blue-500" />
                  ))}
                </div>
                <p className="text-xl text-gray-300 italic mb-8 leading-relaxed">
                  "{t.quote}"
                </p>
              </div>
              
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full bg-gray-700" />
                <div>
                  <h4 className="font-bold text-lg">{t.name}</h4>
                  <p className="text-blue-400 text-sm">{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 pt-16 border-t border-gray-800 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 grayscale opacity-50">
          <div className="flex items-center justify-center font-bold text-2xl">SAMSUNG</div>
          <div className="flex items-center justify-center font-bold text-2xl">NETFLIX</div>
          <div className="flex items-center justify-center font-bold text-2xl">ADOBE</div>
          <div className="flex items-center justify-center font-bold text-2xl">ORACLE</div>
          <div className="flex items-center justify-center font-bold text-2xl">CISCO</div>
          <div className="flex items-center justify-center font-bold text-2xl">INTEL</div>
        </div>
      </div>
    </section>
  );
};