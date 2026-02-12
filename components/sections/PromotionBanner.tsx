"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

const PromotionBanner = () => {
  return (
    <section className="py-4">
      <div className="pixel-perfect-container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#1a1a1a] rounded-[2rem] p-8 md:p-12 overflow-hidden border border-white/5"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="max-w-2xl">
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight uppercase italic">
                Get more than <span className="text-brand-red decoration-brand-red/30 underline decoration-8 underline-offset-8">25% off</span> for <br className="hidden lg:block"/>
                <span className="text-white/90">new subscriptions.</span>
              </h3>
            </div>
            
            <button className="bg-brand-red hover:bg-red-600 text-white px-12 py-5 rounded-[1.5rem] font-black uppercase tracking-tight text-xl italic transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-brand-red/40 whitespace-nowrap">
              Start now
            </button>
          </div>

          {/* Abstract ray elements from bottom right as seen in image */}
          <div className="absolute right-0 bottom-0 w-1/2 h-1/2 pointer-events-none opacity-40">
            <div className="absolute bottom-0 right-0 w-full h-full bg-gradient-to-tl from-brand-red/20 to-transparent blur-3xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PromotionBanner;
