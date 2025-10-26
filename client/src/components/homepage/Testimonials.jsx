import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Mitchell",
      location: "New York, USA",
      customerImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
      text: "This is without question the most stunning piece of jewelry I have ever owned. Thank you NYMIRA for making my moment unforgettable.",
      product: "Diamond Engagement Ring",
      rating: 5
    },
    {
      name: "Priya Sharma",
      location: "Mumbai, India",
      customerImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
      text: "Their craftsmanship blends tradition with modern elegance. Couldn't have wished for a better wedding experience.",
      product: "Custom Bridal Jewelry",
      rating: 5
    },
    {
      name: "James Anderson",
      location: "London, UK",
      customerImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
      text: "Exceptional customer service and flawless design. My wife adored her anniversary gift.",
      product: "Tennis Bracelet",
      rating: 5
    },
    {
      name: "Emily Chen",
      location: "San Francisco, USA",
      customerImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
      text: "The attention to detail is extraordinary. Every visit feels like a luxury experience. Highly recommend their custom designs.",
      product: "Custom Necklace",
      rating: 5
    },
    {
      name: "Michael Thompson",
      location: "Toronto, Canada",
      customerImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
      text: "Best investment in jewelry I've ever made. The quality speaks for itself and their aftercare service is impeccable.",
      product: "Platinum Ring",
      rating: 5
    },
    {
      name: "Isabella Rodriguez",
      location: "Barcelona, Spain",
      customerImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80",
      text: "Exquisite workmanship! The piece arrived perfectly packaged and exceeded all my expectations. True artistry.",
      product: "Emerald Earrings",
      rating: 5
    },
    {
      name: "David Kim",
      location: "Seoul, South Korea",
      customerImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
      text: "The design consultation was thorough and personalized. They truly understood my vision and brought it to life beautifully.",
      product: "Bespoke Ring Set",
      rating: 5
    },
    {
      name: "Sophie Laurent",
      location: "Paris, France",
      customerImage: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&q=80",
      text: "Timeless elegance delivered. The piece has become a family heirloom that will be cherished for generations.",
      product: "Heritage Collection",
      rating: 5
    }
  ];

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const interval = setInterval(next, 7000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[index];

  return (
    <section className="bg-white py-28" id="testimonials">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-gray-50 rounded-full border border-gray-200 text-xs font-light tracking-[0.2em] uppercase text-gray-600 mb-6">
            Testimonials
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-wide text-gray-900 mb-6">
            Loved by Our Clients
          </h2>
          <div className="w-16 h-px bg-[#541409] mx-auto mb-6"></div>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gray-50 rounded-3xl p-12 space-y-8">
            {/* Quote */}
            <div className="relative">
              <div className="text-6xl font-light text-gray-200 leading-none mb-4">"</div>
              <p className="text-gray-700 text-xl font-light leading-relaxed">
                {t.text}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#541409] text-[#541409]" strokeWidth={0} />
              ))}
            </div>

            {/* Customer Info */}
            <div className="flex items-center gap-5 pt-4 border-t border-gray-200">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#541409] p-0.5">
                <img 
                  src={t.customerImage} 
                  alt={t.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="flex-1">
                <p className="font-light text-gray-900 text-lg">{t.name}</p>
                <p className="font-light text-gray-600 text-sm">{t.product}</p>
                <p className="font-light text-gray-500 text-sm">{t.location}</p>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center items-center gap-4 mt-12">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-gray-300 text-gray-700 hover:border-[#541409] hover:text-[#541409] hover:bg-[#541409]/5 transition-all flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-2 transition-all ${
                    i === index ? 'w-8 bg-[#541409]' : 'w-2 bg-gray-300'
                  } rounded-full`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-gray-300 text-gray-700 hover:border-[#541409] hover:text-[#541409] hover:bg-[#541409]/5 transition-all flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
