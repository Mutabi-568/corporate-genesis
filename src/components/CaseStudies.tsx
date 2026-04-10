import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, MoveRight } from 'lucide-react';

const cases = [
  {
    title: "Infrastructure Modernization",
    client: "EuroBank Global",
    before: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/case-study-1-before-a0948fcc-1775835772620.webp",
    after: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/case-study-1-after-0a24bdb9-1775835774407.webp",
    description: "We transformed an aging, inefficient server network into a state-of-the-art hybrid cloud infrastructure.",
    results: ["99.99% Uptime", "30% Cost Reduction", "Instant Scalability"]
  },
  {
    title: "Data Insight Optimization",
    client: "RetailFlow Corp",
    before: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/case-study-2-before-b41fe4c2-1775835774569.webp",
    after: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/case-study-2-after-07684738-1775835773947.webp",
    description: "From chaotic spreadsheets to a unified real-time dashboard powered by machine learning.",
    results: ["Real-time Reporting", "Predictive Analytics", "Improved ROI"]
  }
];

export const CaseStudies = () => {
  const [activeCase, setActiveCase] = useState(0);
  const [showAfter, setShowAfter] = useState(false);

  return (
    <section id="cases" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Case Studies</h2>
          <h3 className="text-4xl font-bold text-gray-900 mb-6">Real Results for Real Businesses</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            {cases.map((c, index) => (
              <motion.div
                key={index}
                onClick={() => setActiveCase(index)}
                className={`p-8 rounded-3xl cursor-pointer transition-all duration-300 border ${activeCase === index ? 'bg-white shadow-xl border-blue-100 scale-105' : 'bg-transparent border-transparent grayscale opacity-60'}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-blue-600 font-bold text-sm uppercase">{c.client}</span>
                  <MoveRight className={`transition-transform duration-300 ${activeCase === index ? 'translate-x-0' : '-translate-x-4'}`} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">{c.title}</h4>
                <p className="text-gray-600 mb-6">{c.description}</p>
                <div className="flex flex-wrap gap-3">
                  {c.results.map((r, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">{r}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="relative group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square">
              <AnimatePresence mode="wait">
                <motion.img
                  key={showAfter ? 'after' : 'before'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  src={showAfter ? cases[activeCase].after : cases[activeCase].before}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              
              <div className="absolute top-6 left-6 flex gap-3">
                <button
                  onClick={() => setShowAfter(false)}
                  className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${!showAfter ? 'bg-white text-gray-900 shadow-lg' : 'bg-black/20 text-white backdrop-blur-md'}`}
                >
                  BEFORE
                </button>
                <button
                  onClick={() => setShowAfter(true)}
                  className={`px-4 py-2 rounded-full font-bold text-sm transition-all ${showAfter ? 'bg-blue-600 text-white shadow-lg' : 'bg-black/20 text-white backdrop-blur-md'}`}
                >
                  AFTER
                </button>
              </div>

              <div className="absolute bottom-6 right-6">
                <div className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl flex items-center gap-4">
                  <div className="bg-blue-600 p-2 rounded-lg text-white"><Maximize2 size={20} /></div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Efficiency Boost</p>
                    <p className="text-lg font-black text-gray-900">+45% Yearly</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-gray-500 text-sm font-medium italic">Click toggle buttons to see the transformation</p>
          </div>
        </div>
      </div>
    </section>
  );
};