import React from 'react';
import { motion } from 'framer-motion';

const milestones = [
  {
    year: "2010",
    title: "The Beginning",
    description: "Founded in San Francisco with a mission to simplify enterprise IT."
  },
  {
    year: "2013",
    title: "Global Expansion",
    description: "Opened offices in London and Singapore to serve European and Asian markets."
  },
  {
    year: "2017",
    title: "AI Research Lab",
    description: "Launched our dedicated AI & Data Science division with top research talent."
  },
  {
    year: "2020",
    title: "The Cloud Era",
    description: "Acquired 'CloudX' to bolster our cloud transformation and DevOps capabilities."
  },
  {
    year: "2024",
    title: "Billion Dollar Milestone",
    description: "Successfully reached $1B in revenue while serving over 500 enterprise clients."
  }
];

export const Timeline = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Our Journey</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">A Decade of Excellence</h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 h-full w-1 bg-gray-100 hidden md:block"></div>

          <div className="space-y-24">
            {milestones.map((m, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Milestone Content */}
                <div className="md:w-1/2 flex justify-center px-8">
                  <div className={`p-8 rounded-3xl bg-gray-50 border border-gray-100 shadow-sm relative ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <span className="text-4xl font-black text-blue-600/20 absolute top-4 right-4">{m.year}</span>
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">{m.title}</h4>
                    <p className="text-gray-600 leading-relaxed">{m.description}</p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-4 border-blue-600 z-10 hidden md:block"></div>

                {/* Spacer */}
                <div className="md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};