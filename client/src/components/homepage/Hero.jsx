import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Sparkles, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=80',
      title: 'Timeless Elegance',
      subtitle: 'Discover our exclusive collection of fine jewelry'
    },
    {
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=1920&q=80',
      title: 'Luxury Redefined',
      subtitle: 'Handcrafted pieces that tell your story'
    },
    {
      image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=1920&q=80',
      title: 'Exquisite Craftsmanship',
      subtitle: 'Where artistry meets perfection'
    },
    {
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1920&q=80',
      title: 'Modern Brilliance',
      subtitle: 'Contemporary designs for the modern woman'
    },
    {
      image: 'https://images.unsplash.com/photo-1588444650700-dd00d013c1e4?w=1920&q=80',
      title: 'Statement Pieces',
      subtitle: 'Make every moment memorable'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 tracking-wider">
            {slides[currentSlide].title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 font-light tracking-wide max-w-2xl mx-auto">
            {slides[currentSlide].subtitle}
          </p>
          {/* Simple Call-to-Action */}
          <Link 
            to="/collection"
            className="inline-block bg-transparent border-2 border-white text-white px-10 py-3 text-lg font-normal tracking-wide hover:bg-[#541409] hover:text-white hover:border-[#541409] transition-all duration-300 hover:scale-105"
          >
            SHOP NOW
          </Link>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 hover:bg-white/30 backdrop-blur-sm text-white p-3 md:p-4 transition-all duration-300 border border-white/20 hover:border-white/40 group"
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform duration-300" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 hover:bg-white/30 backdrop-blur-sm text-white p-3 md:p-4 transition-all duration-300 border border-white/20 hover:border-white/40 group"
        aria-label="Next slide"
      >
        <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform duration-300" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-20 flex gap-2 md:gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 md:w-12 h-2 md:h-3 bg-[#541409]'
                : 'w-2 md:w-3 h-2 md:h-3 bg-[#d1cece] hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
}