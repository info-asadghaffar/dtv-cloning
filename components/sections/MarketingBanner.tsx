"use client";

import React from 'react';
import { motion } from 'framer-motion';

const MarketingBanner = () => {
  return (
    <section className="py-8">
      <div className="pixel-perfect-container">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="relative w-full aspect-[21/6] bg-gradient-to-r from-blue-950 via-zinc-900 to-indigo-950 rounded-3xl overflow-hidden border border-white/10 group"
        >
          <div className="absolute inset-x-0 bottom-0 top-0 left-0 flex flex-col justify-center p-8 md:p-16 z-20">
            <h3 className="text-3xl md:text-5xl font-black text-white mb-2">
              DTV Billing LLC
            </h3>
            <p className="text-xl md:text-2xl font-bold text-white/80 italic mb-6">
              SEO & Digital Marketing
            </p>
            <div className="bg-brand-red text-white font-black italic px-6 py-2 rounded-xl w-fit shadow-xl shadow-brand-red/30">
              #1 Digital Marketing Agency
            </div>
          </div>

          {/* Abstract marketing graphics */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-blue-500/10 rounded-full blur-[100px] animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop" 
              alt="Marketing" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay group-hover:scale-110 transition-transform duration-1000"
            />
          </div>

          {/* "Contact Us" style ribbon */}
          <div className="absolute top-8 right-0 bg-yellow-400 text-black font-black uppercase tracking-widest py-3 px-12 -rotate-[15deg] translate-x-1/4 shadow-2xl z-30">
            Get 20% Discount
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MarketingBanner;
