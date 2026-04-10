import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Twitter, Mail } from 'lucide-react';

const team = [
  {
    name: "Sarah Jenkins",
    role: "Chief Executive Officer",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/team-1-d7ca4dd8-1775835769750.webp",
    bio: "Sarah brings over 20 years of leadership in corporate strategy and innovation."
  },
  {
    name: "Marcus Thorne",
    role: "Head of Operations",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/team-2-310ffe82-1775835770812.webp",
    bio: "Expert in optimizing global supply chains and operational efficiency."
  },
  {
    name: "David Chen",
    role: "Chief Technology Officer",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/team-3-8b694d75-1775835771515.webp",
    bio: "A visionary tech leader specialized in AI and distributed systems."
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/team-4-a9b72854-1775835770217.webp",
    bio: "Driving brand growth through data-driven digital marketing strategies."
  }
];

export const Team = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4"
            >
              Our Leadership
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-gray-900"
            >
              Meet the Visionaries Behind CORECORP
            </motion.h3>
          </div>
          <motion.p
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-gray-600 text-lg max-w-sm"
          >
            Our team combines decades of experience with a passion for innovation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative mb-6 rounded-2xl overflow-hidden aspect-[4/5] shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-4">
                    <Linkedin size={20} className="text-white hover:text-blue-400 cursor-pointer" />
                    <Twitter size={20} className="text-white hover:text-blue-400 cursor-pointer" />
                    <Mail size={20} className="text-white hover:text-blue-400 cursor-pointer" />
                  </div>
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h4>
              <p className="text-blue-600 font-semibold text-sm mb-3 uppercase tracking-wide">{member.role}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};