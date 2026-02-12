"use client";

import React from 'react';
import { motion } from 'framer-motion';

const SoftwareHero = () => {
  return (
    <section className="py-20 bg-deep-black">
      <div className="pixel-perfect-container">
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand-red font-black uppercase tracking-widest text-sm mb-4"
          >
            DTV Network
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-8"
          >
            Department of Software Development & <br className="hidden md:block" /> Marketing
          </motion.h2>
        </div>
      </div>
    </section>
  );
};

export default SoftwareHero;
