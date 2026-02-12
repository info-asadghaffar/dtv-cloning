"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Code, Share2, Globe } from 'lucide-react';

const MarketingFeatures = () => {
  const features = [
    {
      icon: <Code className="w-8 h-8 text-brand-red" />,
      title: "Custom Software",
      description: "We build tailored software solutions that specifically meet your business requirements."
    },
    {
      icon: <Share2 className="w-8 h-8 text-brand-red" />,
      title: "Social Marketing",
      description: "Expand your reach and engage with your audience through strategic social media marketing."
    },
    {
      icon: <Globe className="w-8 h-8 text-brand-red" />,
      title: "SEO Optimization",
      description: "Improve your search engine rankings and drive organic traffic to your website."
    }
  ];

  return (
    <section className="py-16">
      <div className="pixel-perfect-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900 border border-white/5 rounded-3xl p-8 hover:bg-zinc-800 transition-colors group"
            >
              <div className="mb-6 p-4 bg-zinc-800 rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 italic uppercase">
                {feature.title}
              </h3>
              <p className="text-white/50 leading-relaxed italic">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketingFeatures;
