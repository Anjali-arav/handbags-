import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface HeroSliderProps {
  onShopNow: () => void;
  onViewCollections: () => void;
}

export default function HeroSlider({ onShopNow, onViewCollections }: HeroSliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&q=80&w=1600',
      tag: 'Bespoke Artistry',
      title: 'Carry Elegance Everywhere',
      subtitle: 'Premium handbags designed for your everyday style.',
      align: 'text-left'
    },
    {
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1600',
      tag: 'New Arrivals',
      title: 'Designed For Modern Living',
      subtitle: 'Where spacious capacity meets impeccable designer aesthetics.',
      align: 'text-center'
    },
    {
      image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc15aeb9?auto=format&fit=crop&q=80&w=1600',
      tag: 'Limited Edition',
      title: 'Dressed In Rose Gold',
      subtitle: 'The signature party selection made for spectacular evenings.',
      align: 'text-right'
    }
  ];

  // Auto sliding every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <div id="hero-slider-section" className="relative h-[450px] sm:h-[550px] md:h-[650px] w-full bg-black overflow-hidden">
      
      {/* Slides Container */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Dark Linear Gradient Overlays */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-black/20" />

          {/* Slide Text Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className={`max-w-xl md:max-w-2xl ${slide.align === 'text-center' ? 'mx-auto text-center' : slide.align === 'text-right' ? 'ml-auto text-right' : 'text-left'} space-y-4 md:space-y-6 text-white`}>
                
                {/* Floating Badge */}
                <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-[#E5A995]/20 border border-[#E5A995]/30 text-[#E5A995] text-xs font-semibold tracking-widest uppercase ${slide.align === 'text-center' ? 'justify-center' : ''}`}>
                  <Sparkles className="w-3.5 h-3.5 mr-1" />
                  <span>{slide.tag}</span>
                </div>

                {/* Hero Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#FAF6F0] leading-none">
                  {slide.title}
                </h1>

                {/* Subtitle */}
                <p className="text-sm sm:text-base md:text-lg text-neutral-300 font-light max-w-lg mx-auto md:mx-0">
                  {slide.subtitle}
                </p>

                {/* Action Buttons */}
                <div className={`flex flex-wrap items-center gap-4 pt-2 ${slide.align === 'text-center' ? 'justify-center' : slide.align === 'text-right' ? 'justify-end' : 'justify-start'}`}>
                  <button
                    onClick={onShopNow}
                    className="px-6 py-3 rounded-full font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-[#D8A48F] to-[#E5A995] text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
                  >
                    Shop Now
                  </button>
                  <button
                    onClick={onViewCollections}
                    className="px-6 py-3 rounded-full font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider bg-[#111111]/80 hover:bg-[#FAF6F0] text-white hover:text-neutral-900 border border-[#FAF6F0]/30 transition-all duration-200"
                  >
                    View Collection
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 border border-neutral-700/50 text-white hover:bg-[#E5A995] hover:text-neutral-900 transition-all duration-200 focus:outline-none"
        title="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/40 border border-neutral-700/50 text-white hover:bg-[#E5A995] hover:text-neutral-900 transition-all duration-200 focus:outline-none"
        title="Next Slide"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-3 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-[#E5A995] w-6' : 'bg-neutral-500 hover:bg-neutral-300'
            }`}
            title={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
