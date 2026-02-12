"use client";

import React from 'react';
import { motion } from 'framer-motion';

const ActionBanner = () => {
  return (
    <section className="py-20 bg-deep-black">
      <div className="pixel-perfect-container">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[21/9] rounded-[3rem] overflow-hidden group"
        >
          {/* Background Image Placeholder */}
          <div className="absolute inset-0 bg-zinc-900 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2000&auto=format&fit=crop" 
              alt="Action Background" 
              className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2s]"
            />
          </div>

          {/* Content Overlays */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             <motion.button 
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
               className="pointer-events-auto bg-brand-red text-white px-10 py-3.5 rounded-full font-black uppercase italic shadow-2xl shadow-brand-red/50 relative z-20"
             >
               Visit Site
             </motion.button>
          </div>

          {/* Character Image (Absolute Positioned like in the reference) */}
          <div className="absolute bottom-0 right-0 w-1/2 h-full pointer-events-none overflow-visible">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop" 
              alt="Person" 
              className="w-full h-full object-contain object-bottom drop-shadow-2xl"
            />
          </div>

          {/* Retro TV/Element on the left */}
          <div className="absolute left-8 bottom-8 w-1/4 h-1/2 hidden md:block opacity-80 pointer-events-none">
             <img 
               src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop" 
               alt="Retro Element" 
               className="w-full h-full object-contain object-left-bottom"
             />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ActionBanner;
