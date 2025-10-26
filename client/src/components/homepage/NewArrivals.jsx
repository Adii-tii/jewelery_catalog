import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function NewArrivals() {
  const newProducts = [
    { id: 1, name: "Rose Gold Eternity Band", category: "Rings", price: 1899, image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80", badge: "NEW" },
    { id: 2, name: "Pearl Layered Necklace", category: "Necklaces", price: 2299, image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80", badge: "NEW" },
    { id: 3, name: "Diamond Tennis Bracelet", category: "Bracelets", price: 3499, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80", badge: "EXCLUSIVE" },
    { id: 4, name: "Sapphire Drop Earrings", category: "Earrings", price: 1699, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80", badge: "NEW" },
    { id: 5, name: "Platinum Engagement Ring", category: "Rings", price: 4500, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80", badge: "NEW" },
    { id: 6, name: "Emerald Choker Necklace", category: "Necklaces", price: 2899, image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80", badge: "EXCLUSIVE" },
    { id: 7, name: "Gold Chain Bracelet", category: "Bracelets", price: 1299, image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80", badge: "NEW" },
    { id: 8, name: "Diamond Stud Earrings", category: "Earrings", price: 1999, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80", badge: "NEW" },
  ];

  return (
    <section className="bg-[#f8f6f4] py-24">
      <div className="max-w-[1400px] mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-[#5a5a5a] tracking-wide">Latest Jewelry Picks</h2>
          <div className="w-20 h-[2px] bg-[#8b7355] mx-auto mt-4 opacity-70"></div>
        </div>

        {/* Horizontally Scrollable Product Cards */}
        <div className="overflow-x-auto pb-6 -mx-6 px-6 scrollbar-hide">
          <div className="flex gap-8" style={{ width: 'max-content' }}>
            {newProducts.map((product) => (
              <Link 
                key={product.id} 
                to="/collection"
                className="group relative overflow-hidden border border-[#ddd] cursor-pointer flex-shrink-0"
                style={{ width: '300px' }}
              >
                {/* Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#541409]/60 via-[#8b7355]/30 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Badge / Tag at top */}
                {product.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#541409] text-white text-xs font-light tracking-wide px-3 py-1">
                      {product.badge}
                    </span>
                  </div>
                )}

                {/* Name & Price Overlay */}
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl md:text-3xl font-light tracking-wide mb-1">{product.name}</h3>

                  {/* Explore Button */}
                  <button className="mt-3 inline-flex items-center gap-2 px-6 py-2 border border-white/70 text-white text-sm tracking-wide font-light group-hover:bg-[#8b7355] group-hover:border-[#8b7355] transition-all duration-300">
                    Explore
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            to="/collection"
            className="inline-flex items-center gap-3 px-12 py-4 bg-[#541409] text-white rounded-sm font-light tracking-wide hover:bg-[#541409] transition-all duration-300 hover:scale-105 shadow-xl"
          >
            View Full Collection
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}