import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeaturedCollection() {
  const featured = [
    {
      title: "Royal Diamond Set",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&q=80",
      description: "Sophistication crafted in every sparkle"
    },
    {
      title: "Heritage Gold Bangles",
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1200&q=80",
      description: "Tradition wrapped in elegance"
    },
    {
      title: "Modern Elegance Rings",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80",
      description: "A blend of style & timeless beauty"
    }
  ];

  return (
    <section className="bg-[#f8f6f4] py-24" id="featured-collection">
      <div className="max-w-[1400px] mx-auto px-6">

        {/* Modern Card Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featured.map((item, i) => (
            <Link key={i} to="/collection">
              <div className="group relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer">

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[450px] object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#541409]/30 to-transparent opacity-90"></div>

                {/* Title & description */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl md:text-3xl font-light tracking-wide mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm font-light opacity-90 mb-4">
                    {item.description}
                  </p>

                  {/* Button */}
                  <button className="inline-flex items-center gap-2 px-6 py-2 border border-white/70 text-white text-sm tracking-wide font-light rounded-full group-hover:bg-[#8b7355] group-hover:border-[#8b7355] transition-all duration-300">
                    Explore
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 px-12 py-4 bg-[#8b7355] text-white rounded-full font-light tracking-wide hover:bg-[#7a6449] transition-all duration-300 hover:scale-105 shadow-xl"
          >
            View Full Collection
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
