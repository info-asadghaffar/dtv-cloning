"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

const slides = [
  {
    subtitle: "Department of Satellite TV (DirecTV, DishTV)",
    highGrade: "HIGH GRADE",
    brandTitle: "DISH TV",
    refurbished: "REFURBISHED",
    product: "RECEIVERS",
    leftImage: "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=1000&auto=format&fit=crop",
    rightImage: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=1000&auto=format&fit=crop",
    bgClass: "from-brand-red to-red-900"
  },
  {
    subtitle: "High Speed Fiber Internet Solutions",
    highGrade: "ULTRA FAST",
    brandTitle: "GIGABIT",
    refurbished: "NEXT-GEN",
    product: "TECHNOLOGY",
    leftImage: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=1000&auto=format&fit=crop",
    rightImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
    bgClass: "from-blue-700 to-blue-900"
  }
];

const SatelliteHero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="pt-24 pb-8 overflow-hidden bg-black">
      <div className="w-full px-0">
        <div className="text-center mb-6">
          <h1 className="text-white text-xl md:text-3xl font-black uppercase tracking-tight">
            {slides[currentSlide].subtitle}
          </h1>
        </div>

        <div className="relative w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="relative w-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-center"
            >
              {/* Main Banner Background */}
              <div className={cn(
                "absolute inset-0 bg-gradient-to-r transition-all duration-1000",
                slides[currentSlide].bgClass
              )} />
              
              {/* Left Swoosh/Curve (Visual element from image) */}
              <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black/20 to-transparent z-10 hidden md:block" />
              <div className="absolute top-0 left-0 w-64 h-full bg-white/5 skew-x-[-20deg] -translate-x-32 z-10" />

              <div className="pixel-perfect-container relative z-20 flex flex-col md:flex-row items-center justify-between gap-8 h-full">
                {/* Left Side Image */}
                <motion.div 
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="w-1/3 hidden md:block"
                >
                  <img 
                    src={slides[currentSlide].leftImage} 
                    alt="Product Left" 
                    className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -scale-x-100"
                  />
                </motion.div>

                {/* Center Content */}
                <div className="flex-1 text-center py-12">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white italic tracking-tighter mb-2">
                      {slides[currentSlide].highGrade}
                    </h2>
                    <div className="inline-block bg-white px-8 py-2 md:py-4 my-2 transform -skew-x-6">
                      <span className="text-4xl md:text-6xl lg:text-8xl font-black text-black uppercase italic tracking-tighter">
                        {slides[currentSlide].brandTitle}
                      </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white italic tracking-tighter mt-2">
                      {slides[currentSlide].refurbished}
                    </h2>
                    <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white italic tracking-tighter">
                      {slides[currentSlide].product}
                    </h2>
                  </motion.div>
                </div>

                {/* Right Side Image */}
                <motion.div 
                   initial={{ x: 100, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.3, duration: 0.6 }}
                   className="w-1/3 hidden md:block"
                >
                  <img 
                    src={slides[currentSlide].rightImage} 
                    alt="Product Right" 
                    className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                  />
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Indicators */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 z-30">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={cn(
                  "h-1.5 transition-all duration-300 rounded-full",
                  currentSlide === idx ? "w-12 bg-white" : "w-6 bg-white/30"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SatelliteHero;
