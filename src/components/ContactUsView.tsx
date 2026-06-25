import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle2, Globe, Heart } from 'lucide-react';

interface ContactUsViewProps {
  onAddContactMessage: (name: string, email: string, phone: string, message: string) => void;
}

export default function ContactUsView({ onAddContactMessage }: ContactUsViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) return;

    onAddContactMessage(name, email, phone, message);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleWhatsAppTrigger = () => {
    const text = 'Hello Luxe Handbags! I have a general inquiry regarding custom colors and styles. Please help me out. Thank you.';
    const url = `https://wa.me/918919449475?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'referrerPolicy=no-referrer');
  };

  return (
    <div className="bg-[#FAF6F0]/40 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-serif font-extrabold text-neutral-900">
            Contact the Atelier
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-light">
            Our luxury consultants are available around the clock to assist you with bespoke handbag selections, custom corporate orders, or delivery support.
          </p>
        </div>

        {/* Contact Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Details & Map (Lg: 5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Handbag Consultation cards */}
            <div className="bg-[#111111] text-[#FAF6F0] p-6 rounded-2xl space-y-4 shadow-xl">
              <h3 className="font-serif font-bold text-lg border-b border-neutral-800 pb-2 text-[#E5A995]">
                Direct Advisory Channels
              </h3>

              <div className="space-y-4 text-xs font-light">
                
                <div className="flex items-start space-x-3">
                  <Phone className="w-5 h-5 text-[#E5A995] shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Advisory Line (24/7)</p>
                    <p className="text-neutral-300 mt-0.5">+91 89194 49475</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Mail className="w-5 h-5 text-[#E5A995] shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Concierge Email</p>
                    <p className="text-neutral-300 mt-0.5">advisor@luxehandbags.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#E5A995] shrink-0" />
                  <div>
                    <p className="font-semibold text-white">Mumbai Atelier Salon</p>
                    <p className="text-neutral-300 mt-0.5">Colaba Causeway, Block B, Mumbai, Maharashtra 400005</p>
                  </div>
                </div>

              </div>

              {/* Instant WhatsApp floating action trigger inside contact */}
              <button
                onClick={handleWhatsAppTrigger}
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors mt-2"
              >
                <span>💬 WhatsApp Quick Inquire</span>
              </button>

            </div>

            {/* Vector Interactive Map representer */}
            <div className="bg-white p-4 rounded-2xl border border-neutral-100 shadow-md space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-neutral-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <Globe className="w-4 h-4 text-[#D8A48F]" />
                  <span>Flagship Salon Location</span>
                </span>
                <a
                  href="https://maps.google.com/?q=Colaba+Causeway+Mumbai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D8A48F] hover:text-[#E5A995] font-semibold underline text-xxs uppercase"
                >
                  Get Directions
                </a>
              </div>

              {/* Custom High-Quality Vector Style Map Canvas */}
              <div className="h-44 bg-neutral-100 rounded-xl relative overflow-hidden border border-neutral-200/60 flex items-center justify-center">
                
                {/* Visual streets vector representation */}
                <div className="absolute inset-0 bg-[#eef1f4]">
                  {/* Grid of stylized streets */}
                  <div className="absolute top-1/3 left-0 w-full h-4 bg-white/70 rotate-12" />
                  <div className="absolute top-2/3 left-0 w-full h-6 bg-white/70 -rotate-6" />
                  <div className="absolute top-0 left-1/4 w-5 h-full bg-white/70 rotate-45" />
                  <div className="absolute top-0 left-3/4 w-8 h-full bg-white/70 -rotate-12" />
                  {/* Sea body representing Colaba proximity */}
                  <div className="absolute top-0 right-0 w-1/4 h-full bg-blue-100/40 rounded-l-full" />
                </div>

                {/* Marker */}
                <div className="relative z-10 text-center space-y-1 scale-105">
                  <div className="w-8 h-8 bg-neutral-900 rounded-full flex items-center justify-center mx-auto border-2 border-[#D8A48F] shadow-lg animate-bounce">
                    <Heart className="w-4 h-4 text-[#E5A995] fill-current" />
                  </div>
                  <p className="text-[10px] font-black text-neutral-900 bg-white/95 px-2 py-0.5 rounded border border-neutral-200 shadow-sm uppercase tracking-wider">
                    Luxe Flagship
                  </p>
                  <p className="text-[8px] text-neutral-500 font-light">Colaba Causeway, Mumbai</p>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Submission Form (Lg: 7 columns) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-neutral-100 shadow-xl space-y-6">
            
            <div>
              <h3 className="font-serif font-bold text-xl text-neutral-900">
                Log an Inquiry
              </h3>
              <p className="text-xs text-neutral-400 font-light mt-0.5">
                Complete this form and our bespoke client coordinators will contact you shortly.
              </p>
            </div>

            {submitted && (
              <div className="p-4 bg-emerald-50 text-emerald-800 text-xs sm:text-sm rounded-lg border border-emerald-100 flex items-start space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Message logged successfully!</p>
                  <p className="text-xs font-light mt-0.5">Thank you, we will contact you soon on the phone line/email provided.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full name */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 focus:outline-none focus:border-[#D8A48F] bg-neutral-50/50 focus:bg-white"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 focus:outline-none focus:border-[#D8A48F] bg-neutral-50/50 focus:bg-white"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 99999 88888"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 focus:outline-none focus:border-[#D8A48F] bg-neutral-50/50 focus:bg-white"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="font-bold text-neutral-700 uppercase tracking-wider">Detailed Message *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe what style, color, or delivery query you want to inquire about..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full p-3 rounded border border-neutral-200 focus:outline-none focus:border-[#D8A48F] bg-neutral-50/50 focus:bg-white resize-none"
                  />
                </div>

              </div>

              {/* Submit trigger */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white font-bold uppercase tracking-widest hover:opacity-95 shadow-md flex items-center justify-center space-x-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry Request</span>
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  );
}
