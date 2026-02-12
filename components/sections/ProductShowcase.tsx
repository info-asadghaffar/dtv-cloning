"use client";

import React from 'react';
import { motion } from 'framer-motion';

const ProductShowcase = () => {
  const products = [
    { id: 1, name: "HD DVR Receiver", price: "49.99", image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=500&auto=format&fit=crop" },
    { id: 2, name: "Dish TV Antenna", price: "29.99", image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=500&auto=format&fit=crop" },
    { id: 3, name: "Remote Control", price: "15.99", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop" },
    { id: 4, name: "Mounting Kit", price: "19.99", image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=500&auto=format&fit=crop" },
    { id: 5, name: "HDMI Cable", price: "12.99", image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=500&auto=format&fit=crop" },
    { id: 6, name: "Signal Booster", price: "39.99", image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=500&auto=format&fit=crop" },
    { id: 7, name: "Splitter", price: "9.99", image: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=500&auto=format&fit=crop" },
    { id: 8, name: "Network Card", price: "24.99", image: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=500&auto=format&fit=crop" },
  ];

  return (
    <section id="products" className="py-20">
      <div className="pixel-perfect-container">
        <div className="text-center mb-16">
          <p className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4 italic underline decoration-2 underline-offset-4">Top Seller Products</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase text-white italic">Featured Products</h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden hover:border-brand-red/30 transition-all group"
            >
              <div className="aspect-square relative overflow-hidden bg-zinc-800">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4 md:p-6 text-center">
                <h3 className="text-white font-black italic uppercase text-sm md:text-base mb-2">{product.name}</h3>
                <p className="text-brand-red font-black text-lg mb-4 italic">${product.price}</p>
                <button className="w-full py-2.5 rounded-xl bg-zinc-800 text-white text-xs font-black uppercase tracking-wider hover:bg-brand-red transition-colors active:scale-95 italic">
                  Order Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
