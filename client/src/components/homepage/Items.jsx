import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Items() {
  const collections = [
    {
      title: "Rings",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
    },
    {
      title: "Necklaces",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
    },
    {
      title: "Bracelets",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80"
    },
    {
      title: "Earrings",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80"
    },
    {
      title: "Mangalsutra",
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80"
    },
    {
      title: "Pendants",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
    },
    {
      title: "Bangles",
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&q=80"
    },
    {
      title: "Bridal Sets",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
    }
  ];

  return (
    <section className="bg-[#fbf9f6] py-16 sm:py-20 md:py-28" id="collections">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">

        {/* Modern Header */}
        <div className="text-center pb-12 sm:pb-16 md:pb-20">
          <span className="text-xs sm:text-sm tracking-[0.2em] sm:tracking-[0.3em] text-[#8b7355] font-light">
            OUR COLLECTIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-[#4c4c4c] mt-3 sm:mt-4">
            Explore Jewelry Categories
          </h2>
          <div className="w-20 sm:w-24 h-[2px] bg-[#8b7355] mx-auto mt-4 sm:mt-6"></div>
        </div>

        {/* Modern Editorial Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {collections.map((item, i) => (
            <Link
              key={i}
              to="/collection"
              className="group relative overflow-hidden aspect-[4/5] sm:aspect-[4/5] md:aspect-[4/5] shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              />
              
              {/* Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80 group-hover:opacity-90 transition-all duration-500"></div>

              {/* Title on Image */}
              <div className="absolute bottom-3 sm:bottom-6 left-3 sm:left-6 right-3 sm:right-6">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-light text-white tracking-wide mb-1 sm:mb-2">
                  {item.title}
                </h3>

                {/* Hover CTA Reveal */}
                <span className="inline-flex items-center gap-2 text-xs text-white/90 tracking-wider opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400">
                  Explore
                  <ArrowRight size={12} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 px-12 py-4 bg-[#8b7355] text-white font-light tracking-wide hover:bg-[#7a6449] transition-all duration-300 hover:scale-105 shadow-xl"
          >
            <span>View Entire Catalogue</span>
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
