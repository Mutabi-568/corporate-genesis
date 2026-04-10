import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Target } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: <Target className="text-blue-600" size={32} />,
      title: "Our Mission",
      description: "To empower organizations through innovative technology solutions that drive sustainable growth and excellence."
    },
    {
      icon: <Award className="text-blue-600" size={32} />,
      title: "Our Vision",
      description: "Becoming the global standard for digital transformation and strategic business consulting by 2030."
    },
    {
      icon: <Users className="text-blue-600" size={32} />,
      title: "Our Values",
      description: "Integrity, innovation, and client-centricity are at the heart of everything we do and every decision we make."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">About Our Company</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              We Are the Partners You Need to Scale Successfully
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Founded in 2010, CORECORP has evolved from a small boutique consultancy into a global powerhouse of innovation. We blend technical prowess with business acumen to solve the most complex challenges.
            </p>
            
            <div className="space-y-4">
              {['Industry-leading expertise in AI and Cloud', 'Tailored solutions for enterprise-scale growth', 'Dedicated 24/7 post-deployment support'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-500" size={24} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className="mt-10 px-8 py-3 bg-gray-900 text-white rounded-lg hover:bg-black transition-colors font-semibold">
              Learn More About Us
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/service-2-188773a1-1775835770067.webp"
                alt="Strategy Meeting"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="mb-6 p-4 bg-white rounded-xl inline-block shadow-sm group-hover:scale-110 transition-transform">
                {value.icon}
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h4>
              <p className="text-gray-600 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};