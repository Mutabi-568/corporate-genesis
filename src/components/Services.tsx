import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, BarChart, Shield, Check, X } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const services = [
  {
    title: "Cloud Transformation",
    icon: <Cloud size={32} />,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/service-1-62da0895-1775835770384.webp",
    description: "Seamlessly migrate and optimize your business infrastructure in the cloud for maximum scalability and efficiency."
  },
  {
    title: "Data Analytics",
    icon: <BarChart size={32} />,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/service-2-188773a1-1775835770067.webp",
    description: "Unlock actionable insights from your data using advanced machine learning models and intuitive visualizations."
  },
  {
    title: "Cybersecurity",
    icon: <Shield size={32} />,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/service-3-9162b098-1775835770956.webp",
    description: "Protect your digital assets with enterprise-grade security protocols, continuous monitoring, and threat detection."
  }
];

const comparisonData = [
  { feature: "24/7 Support", basic: true, professional: true, enterprise: true },
  { feature: "Custom API Integration", basic: false, professional: true, enterprise: true },
  { feature: "Dedicated Manager", basic: false, professional: false, enterprise: true },
  { feature: "Cloud Migration", basic: true, professional: true, enterprise: true },
  { feature: "Advanced Security", basic: false, professional: true, enterprise: true },
  { feature: "SLA Guarantee", basic: false, professional: false, enterprise: true },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4"
          >
            Our Core Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
          >
            Comprehensive Solutions for Modern Businesses
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="h-48 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="text-blue-600 mb-4">{service.icon}</div>
                <h4 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h4>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <a href="#" className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <Check size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100">
          <h4 className="text-3xl font-bold text-gray-900 mb-10 text-center">Plan Comparison</h4>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[300px] text-lg font-bold">Feature</TableHead>
                  <TableHead className="text-center text-lg font-bold">Basic</TableHead>
                  <TableHead className="text-center text-lg font-bold text-blue-600">Professional</TableHead>
                  <TableHead className="text-center text-lg font-bold">Enterprise</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row) => (
                  <TableRow key={row.feature} className="hover:bg-gray-50/50">
                    <TableCell className="font-medium text-gray-700">{row.feature}</TableCell>
                    <TableCell className="text-center">
                      {row.basic ? <Check className="mx-auto text-green-500" /> : <X className="mx-auto text-gray-300" />}
                    </TableCell>
                    <TableCell className="text-center bg-blue-50/30">
                      {row.professional ? <Check className="mx-auto text-blue-600" /> : <X className="mx-auto text-gray-300" />}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.enterprise ? <Check className="mx-auto text-green-500" /> : <X className="mx-auto text-gray-300" />}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </section>
  );
};