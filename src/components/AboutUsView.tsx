import React from 'react';
import { Sparkles, Heart, Award, ShieldCheck, Gem } from 'lucide-react';

export default function AboutUsView() {
  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-16 px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          
          {/* Text content (Md: 7 columns) */}
          <div className="md:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#D8A48F]/10 border border-[#D8A48F]/20 text-[#D8A48F]">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px] font-black uppercase tracking-widest">Atelier Heritage</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-neutral-900 leading-tight">
              Our Story
            </h2>

            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-serif italic">
              "Luxe Handbags brings premium fashion accessories designed for modern women."
            </p>

            <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed font-light">
              Founded in 2026, Luxe Handbags was born out of a desire to create pristine accessories that blend timeless traditional craftsmanship with structural modernity. Each design is sketched in our atelier, sourced with carefully verified full-grain leathers, and built with luxury heavy-gauge hardware.
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-widest border-l-2 border-[#D8A48F] pl-3">
                  Our Mission
                </h4>
                <p className="text-xs text-neutral-500 font-light leading-relaxed">
                  To democratize genuine luxury. We bypass traditional retail markups to bring you masterpieces without high prices.
                </p>
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-widest border-l-2 border-[#D8A48F] pl-3">
                  Our Vision
                </h4>
                <p className="text-xs text-neutral-500 font-light leading-relaxed">
                  To become the world's most trusted designer house for eco-conscious, responsibly sourced premium leather handbags.
                </p>
              </div>
            </div>

          </div>

          {/* Luxury Atelier Image (Md: 5 columns) */}
          <div className="md:col-span-5 relative aspect-[4/5] rounded-2xl overflow-hidden border border-neutral-100 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&q=80&w=800"
              alt="Luxury leather craftsmanship atelier"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Soft tint over image */}
            <div className="absolute inset-0 bg-[#D8A48F]/10 mix-blend-multiply" />
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-lg text-center border border-neutral-100 shadow">
              <p className="text-[10px] font-black text-[#111111] uppercase tracking-widest">Handcrafted in Mumbai Atelier</p>
            </div>
          </div>

        </div>

        {/* Quality Promise Banner */}
        <div className="bg-[#111111] text-white p-6 sm:p-10 rounded-2xl text-center space-y-4 shadow-xl">
          <Gem className="w-10 h-10 text-[#E5A995] mx-auto animate-pulse" />
          <h3 className="font-serif font-bold text-2xl text-[#FAF6F0] tracking-wider uppercase">Our Quality Promise</h3>
          <p className="text-xs sm:text-sm text-neutral-300 max-w-2xl mx-auto leading-relaxed font-light">
            We promise that every stitch, fastener, divider, and handle is built with absolute mastery. If you identify any structural imperfection or are dissatisfied, we offer a complimentary 100% money-back refund within a 7-day period.
          </p>
        </div>

        {/* Why Choose Us Cards */}
        <div className="space-y-8">
          <div className="text-center space-y-2">
            <h3 className="font-serif font-bold text-2xl text-neutral-900">Why Choose Luxe Handbags</h3>
            <p className="text-xs text-neutral-400 font-light">Discover the luxury standards that set our bags apart.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1: Premium Materials */}
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm space-y-3 hover:shadow-md transition-shadow">
              <Award className="w-8 h-8 text-[#D8A48F]" />
              <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">Premium Materials</h4>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                We select only top-grain Italian leather, ultra-soft suede lining, and golden locks that never tarnish.
              </p>
            </div>

            {/* Card 2: Affordable Luxury */}
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm space-y-3 hover:shadow-md transition-shadow">
              <Gem className="w-8 h-8 text-[#D8A48F]" />
              <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">Affordable Luxury</h4>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                By removing middle agents, we offer the raw materials of luxury at a fraction of standard fashion prices.
              </p>
            </div>

            {/* Card 3: Trendy Designs */}
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm space-y-3 hover:shadow-md transition-shadow">
              <Sparkles className="w-8 h-8 text-[#D8A48F]" />
              <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">Trendy Designs</h4>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                Our design catalog is updated seasonally, combining classical silhouettes with modern touch-ups.
              </p>
            </div>

            {/* Card 4: Customer Satisfaction */}
            <div className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm space-y-3 hover:shadow-md transition-shadow">
              <ShieldCheck className="w-8 h-8 text-[#D8A48F]" />
              <h4 className="text-sm font-bold text-neutral-900 uppercase tracking-wider">Patron Satisfaction</h4>
              <p className="text-xs text-neutral-500 font-light leading-relaxed">
                Our customer support team is available 24/7. We guarantee secure payment channels and seamless delivery.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
