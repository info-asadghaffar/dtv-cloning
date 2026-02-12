"use client";

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Satellite } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-deep-black border-t border-white/5 pt-20 pb-10">
      <div className="pixel-perfect-container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="bg-brand-red p-1.5 rounded-lg">
                <Satellite className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white uppercase italic">
                DTV <span className="text-brand-red">Network</span>
              </span>
            </Link>
            <p className="text-white/50 italic leading-relaxed mb-6">
              Your premier destination for satellite TV services and digital marketing solutions. Experience the best in entertainment and technology.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-white/50 hover:bg-brand-red hover:text-white transition-all"><Facebook size={18} /></Link>
              <Link href="#" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-white/50 hover:bg-brand-red hover:text-white transition-all"><Twitter size={18} /></Link>
              <Link href="#" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-white/50 hover:bg-brand-red hover:text-white transition-all"><Instagram size={18} /></Link>
              <Link href="#" className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center text-white/50 hover:bg-brand-red hover:text-white transition-all"><Youtube size={18} /></Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black italic uppercase mb-8">Satellite TV</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">DirecTV Packages</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">DishTV Offers</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">HD DVR Receivers</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Request Installation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black italic uppercase mb-8">Marketing</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">SEO Services</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Digital Strategy</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Social Management</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Content Creation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black italic uppercase mb-8">Support</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Help Center</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Terms of Service</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Privacy Policy</Link></li>
              <li><Link href="#" className="text-white/50 hover:text-brand-red transition-colors italic">Cookies</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-sm italic">
            © 2026 DTV Network. All rights reserved.
          </p>
          <div className="flex gap-8 text-white/30 text-sm italic">
            <Link href="#" className="hover:text-white">Legal</Link>
            <Link href="#" className="hover:text-white">Sitemap</Link>
            <Link href="#" className="hover:text-white">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
