import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';

const posts = [
  {
    title: "Navigating the Future of Cloud Computing",
    excerpt: "Discover the emerging trends that will define cloud infrastructure in 2025 and beyond.",
    date: "March 15, 2024",
    author: "David Chen",
    category: "Technology",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/service-1-62da0895-1775835770384.webp"
  },
  {
    title: "Strategic Consulting in a Post-Digital World",
    excerpt: "How traditional consulting models are being disrupted by AI and automation technologies.",
    date: "March 10, 2024",
    author: "Sarah Jenkins",
    category: "Business",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/service-2-188773a1-1775835770067.webp"
  },
  {
    title: "The Zero-Trust Architecture Essentials",
    excerpt: "Implementing robust security frameworks for a distributed and remote workforce.",
    date: "March 05, 2024",
    author: "Elena Rodriguez",
    category: "Security",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/df7ff780-e049-4ea5-b00d-d2a284305ae8/service-3-9162b098-1775835770956.webp"
  }
];

export const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-4">Our Blog</h2>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">Latest Insights & Analysis</h3>
          </div>
          
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600">
                    {post.category}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 font-bold">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                </div>
                
                <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h4>
                <p className="text-gray-600 mb-6 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center gap-2 text-blue-600 font-bold">
                  Read Full Article <ArrowRight size={18} className="transition-transform group-hover:translate-x-2" />
                </div>
              </motion.article>
            ))
          ) : (
            <div className="col-span-3 py-20 text-center">
              <p className="text-gray-500 text-lg">No articles found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};