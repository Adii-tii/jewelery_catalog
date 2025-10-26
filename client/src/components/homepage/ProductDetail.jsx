import React, { useState } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { products } from "../../data/products";

export default function CatalogueProduct() {
  const [selectedImage, setSelectedImage] = useState(0);
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(p => p.id === parseInt(id)) || products[0];

  if (!product.specs) {
    product.specs = [
      ['Material', '18k Gold'],
      ['Origin', 'Ethically Sourced'],
      ['Crafted In', 'India'],
      ['Finish', 'Premium Polish'],
    ];
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-6">
        <button
          onClick={() => navigate("/collection")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-700 hover:border-[#541409] hover:text-[#541409] hover:bg-[#541409]/5 transition-all duration-300 font-light group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span className="tracking-wide text-sm">Back to Collections</span>
        </button>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl overflow-hidden group">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Discount Badge */}
              {product.discount && (
                <div className="absolute top-6 left-6 bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-light tracking-wider z-20">
                  {product.discount}
                </div>
              )}

              {/* Navigation Arrows */}
              <button
                className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-20"
                onClick={() => setSelectedImage((p) => Math.max(0, p - 1))}
              >
                <ChevronLeft size={24} className="text-gray-700" />
              </button>
              <button
                className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100 z-20"
                onClick={() => setSelectedImage((p) => Math.min(3, p + 1))}
              >
                <ChevronRight size={24} className="text-gray-700" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4 justify-center lg:justify-start">
              {[1, 2, 3, 4].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    selectedImage === i
                      ? "border-[#541409] opacity-100"
                      : "border-gray-200 opacity-50 hover:opacity-75"
                  }`}
                >
                  <img
                    src={product.image}
                    alt={`${product.name} thumbnail ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center space-y-8">
            
            {/* Category Tag */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-[#541409]/20"></div>
              <p className="text-xs font-light tracking-[0.2em] uppercase text-[#541409]">
                {product.category} Collection
              </p>
            </div>

            {/* Product Name */}
            <div>
              <h1 className="text-5xl font-light tracking-wide text-gray-900 leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 pt-2">
              <p className="text-4xl font-light text-[#541409]">${product.price}</p>
              {product.originalPrice && (
                <p className="text-xl text-gray-400 line-through font-extralight">
                  ${product.originalPrice}
                </p>
              )}
            </div>

            {/* Description */}
            <p className="text-gray-600 font-light leading-relaxed text-base max-w-lg pt-2">
              {product.tagline}. {product.description}
            </p>

            {/* Divider */}
            <div className="h-px bg-gray-200 w-full my-4"></div>

            {/* Contact Section */}
            <div className="bg-gray-50 rounded-2xl p-6 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-px bg-[#541409]/20 mt-2"></div>
                <div className="space-y-2">
                  <h3 className="text-sm font-light tracking-[0.15em] uppercase text-gray-500">Interested in this piece?</h3>
                  <p className="text-sm font-light text-gray-600 leading-relaxed">
                    Contact us for inquiries about availability, customization, or to schedule a private viewing.
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-200 w-full"></div>

            {/* Specifications */}
            <div className="space-y-6 pt-2">
              <h3 className="text-sm font-light tracking-[0.2em] uppercase text-gray-500 mb-4">
                Specifications
              </h3>
              <div className="grid grid-cols-2 gap-6">
                {product.specs?.map(([label, value]) => (
                  <div key={label} className="space-y-1">
                    <p className="text-xs font-light tracking-wider uppercase text-gray-400">
                      {label}
                    </p>
                    <p className="text-sm font-light text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Explore Collection */}
            <div className="pt-4">
              <button
                onClick={() => navigate("/collection")}
                className="text-sm tracking-wide text-gray-600 hover:text-[#541409] transition-colors font-light flex items-center gap-2 group"
              >
                Explore the Collection
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}