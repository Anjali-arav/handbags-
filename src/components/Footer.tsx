import React from 'react';
import { Mail, Phone, MapPin, Heart, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export default function Footer({ setCurrentView }: FooterProps) {
  const handleNavClick = (view: string) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-[#111111] text-white border-t border-neutral-800">
      
      {/* Brand Trust Bar */}
      <div className="border-b border-neutral-800 py-8 bg-[#181818]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4">
            <ShieldCheck className="w-8 h-8 text-[#E5A995] shrink-0" />
            <div>
              <h4 className="font-sans font-semibold text-sm tracking-wider uppercase text-[#FAF6F0]">Premium Quality Guarantee</h4>
              <p className="text-xs text-neutral-400 mt-1">Every item is rigorously certified for authenticity & workmanship.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4">
            <Truck className="w-8 h-8 text-[#E5A995] shrink-0" />
            <div>
              <h4 className="font-sans font-semibold text-sm tracking-wider uppercase text-[#FAF6F0]">Fully Insured Shipping</h4>
              <p className="text-xs text-neutral-400 mt-1">Complimentary door-step deliveries across all pincodes in India.</p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-2 md:space-y-0 md:space-x-4">
            <RotateCcw className="w-8 h-8 text-[#E5A995] shrink-0" />
            <div>
              <h4 className="font-sans font-semibold text-sm tracking-wider uppercase text-[#FAF6F0]">No-Hassle Return Policy</h4>
              <p className="text-xs text-neutral-400 mt-1">We offer a transparent 7-day period for seamless returns/exchanges.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Brand Info */}
        <div className="space-y-4">
          <h3 className="text-2xl font-serif tracking-widest font-bold bg-gradient-to-r from-[#D8A48F] via-[#FAF6F0] to-[#E5A995] bg-clip-text text-transparent">
            LUXE
          </h3>
          <p className="text-sm text-neutral-400 leading-relaxed font-light">
            Luxury handbags handpicked and crafted for modern women of sophistication. Carrying elegance, confidence, and bespoke artistry into your everyday life.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-900 rounded-full text-neutral-400 hover:text-[#E5A995] transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-900 rounded-full text-neutral-400 hover:text-[#E5A995] transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-neutral-900 rounded-full text-neutral-400 hover:text-[#E5A995] transition-colors">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#FAF6F0] border-l-2 border-[#D8A48F] pl-3">
            Quick Navigation
          </h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>
              <button onClick={() => handleNavClick('home')} className="hover:text-[#E5A995] transition-colors">
                Home Page
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('shop')} className="hover:text-[#E5A995] transition-colors">
                Shop Bags
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('about')} className="hover:text-[#E5A995] transition-colors">
                Our Story (About)
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('contact')} className="hover:text-[#E5A995] transition-colors">
                Contact & Maps
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Policies & Customer Care */}
        <div className="space-y-4">
          <h4 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#FAF6F0] border-l-2 border-[#D8A48F] pl-3">
            Policies & Service
          </h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>
              <button onClick={() => handleNavClick('customer')} className="hover:text-[#E5A995] transition-colors">
                My Orders & Dashboard
              </button>
            </li>
            <li>
              <a href="#privacy" onClick={(e) => { e.preventDefault(); alert('Luxe Handbags Privacy Policy: We prioritize your security. Your financial data and personal contact information is heavily guarded under 256-bit encryption. We never rent or sell your details.'); }} className="hover:text-[#E5A995] transition-colors block">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" onClick={(e) => { e.preventDefault(); alert('Luxe Handbags Terms & Conditions: All items offered are original designs by certified fashion houses. Delivery schedules are optimized based on carrier security protocols.'); }} className="hover:text-[#E5A995] transition-colors block">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#returns" onClick={(e) => { e.preventDefault(); alert('Luxe Handbags Return Policy: Items in unused condition with tag seals intact may be picked up for complimentary return or exchange within 7 days of purchase.'); }} className="hover:text-[#E5A995] transition-colors block">
                Return Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Us & Address */}
        <div className="space-y-4">
          <h4 className="font-sans font-semibold text-sm tracking-widest uppercase text-[#FAF6F0] border-l-2 border-[#D8A48F] pl-3">
            The Salon (Contact)
          </h4>
          <ul className="space-y-3 text-sm text-neutral-400">
            <li className="flex items-start space-x-3">
              <Phone className="w-4 h-4 text-[#E5A995] shrink-0 mt-1" />
              <div>
                <p className="text-white">+91 89194 49475</p>
                <p className="text-xs text-neutral-500">24/7 Client Advisory Desk</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Mail className="w-4 h-4 text-[#E5A995] shrink-0 mt-1" />
              <div>
                <p className="text-white">advisor@luxehandbags.com</p>
                <p className="text-xs text-neutral-500">Bespoke Concierge Orders</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <MapPin className="w-4 h-4 text-[#E5A995] shrink-0 mt-1" />
              <div>
                <p className="text-white">Luxe Handbags Atelier</p>
                <p className="text-xs text-neutral-500">Colaba Causeway, Mumbai, India</p>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-neutral-900 bg-[#0c0c0c] py-6 text-center text-xs text-neutral-500">
        <p>© 2026 Luxe Handbags. All Rights Reserved. Designed with absolute luxury and elegance.</p>
        <p className="mt-1 flex items-center justify-center text-[10px] text-neutral-600">
          Handcrafted in India <Heart className="w-3 h-3 text-red-500 mx-1 fill-current" /> for connoisseurs worldwide.
        </p>
      </div>

    </footer>
  );
}
