"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

const PaymentSection = () => {
  return (
    <section className="py-20">
      <div className="pixel-perfect-container">
        {/* Top Banner Part */}
        <div className="text-center mb-12">
           <h2 className="text-3xl md:text-4xl font-black uppercase text-white italic mb-8">Easy Payment Options</h2>
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="bg-brand-red py-6 rounded-2xl md:rounded-full px-8 md:px-16"
           >
             <div className="flex flex-wrap justify-center gap-8 md:gap-16">
               <div className="flex items-center gap-3">
                 <div className="bg-white/20 p-2 rounded-lg"><Phone className="w-5 h-5 text-white" /></div>
                 <span className="text-white font-black italic">+1 (555) 123-4567</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="bg-white/20 p-2 rounded-lg"><Mail className="w-5 h-5 text-white" /></div>
                 <span className="text-white font-black italic">support@dtvnetwork.com</span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="bg-white/20 p-2 rounded-lg"><MapPin className="w-5 h-5 text-white" /></div>
                 <span className="text-white font-black italic">New York, USA</span>
               </div>
             </div>
           </motion.div>
        </div>

        {/* Newsletter / Final Action Part */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative bg-zinc-900 rounded-[3rem] p-12 md:p-20 overflow-hidden border border-white/5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl md:text-5xl font-black text-white italic mb-6 leading-tight">
                Ready to Upgrade Your <span className="text-brand-red underline">Entertainment?</span>
              </h3>
              <p className="text-white/50 text-xl font-medium italic mb-10">
                Subscribe to our newsletter for the latest deals and satellite updates.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-zinc-800 text-white border-none rounded-2xl px-6 py-4 flex-grow focus:ring-2 focus:ring-brand-red outline-none italic font-medium"
                />
                <button className="bg-brand-red text-white px-10 py-4 rounded-2xl font-black uppercase italic shadow-xl shadow-brand-red/30 hover:scale-105 transition-transform active:scale-95">
                  Sign Up
                </button>
              </div>
            </div>

            <div className="relative aspect-square">
              {/* Graphic elements */}
              <div className="absolute inset-0 bg-brand-red/10 rounded-full blur-[100px] animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop" 
                alt="Upgrade" 
                className="w-full h-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PaymentSection;
