import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! Our team will contact you shortly.");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-2/5 bg-gray-900 p-12 lg:p-16 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-blue-400 font-bold tracking-wider uppercase text-sm mb-4">Contact Us</h2>
              <h3 className="text-4xl font-bold mb-8">Ready to Elevate Your Business?</h3>
              <p className="text-gray-400 mb-12 leading-relaxed">
                Schedule a consultation with our experts and discover how CORECORP can drive your digital transformation journey.
              </p>

              <div className="space-y-8">
                <div className="flex gap-6 items-start">
                  <div className="bg-white/10 p-4 rounded-2xl text-blue-400"><MapPin size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg">Global HQ</h4>
                    <p className="text-gray-400">123 Innovation Drive, Tech City, SF 94105</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="bg-white/10 p-4 rounded-2xl text-blue-400"><Phone size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg">Call Us</h4>
                    <p className="text-gray-400">+1 (800) CORE-CORP</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <div className="bg-white/10 p-4 rounded-2xl text-blue-400"><Mail size={24} /></div>
                  <div>
                    <h4 className="font-bold text-lg">Email Us</h4>
                    <p className="text-gray-400">inquiry@corecorp.global</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-white/10 flex gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`}
                    alt="Team"
                    className="w-10 h-10 rounded-full border-2 border-gray-900 bg-gray-800"
                  />
                ))}
              </div>
              <p className="text-sm text-gray-400 font-medium">Join 500+ leaders already working with us.</p>
            </div>
          </div>

          <div className="lg:w-3/5 p-12 lg:p-20 bg-white">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <Input required placeholder="Jane Doe" className="h-12 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Work Email</label>
                  <Input required type="email" placeholder="jane@company.com" className="h-12 rounded-xl" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Subject</label>
                <Input required placeholder="How can we help?" className="h-12 rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Message</label>
                <Textarea required placeholder="Tell us about your project..." className="min-h-[150px] rounded-xl resize-none" />
              </div>
              
              <Button size="lg" className="w-full h-14 rounded-xl bg-blue-600 hover:bg-blue-700 text-lg font-bold transition-all hover:shadow-xl hover:shadow-blue-600/20">
                Send Message <Send className="ml-2" size={20} />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};