import React from 'react';
import { Shield, Award, Truck, RefreshCw, Diamond, HeartHandshake, Clock, BadgeCheck, Users, TrendingUp, Star } from 'lucide-react';

export default function Features() {
  return (
    <section className="bg-white py-20" id="features">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-gray-50 rounded-full border border-gray-200 text-xs font-light tracking-[0.2em] uppercase text-gray-600 mb-4">
            Why Choose Us
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-wide text-gray-900 mb-4">
            The NYMIRA Difference
          </h2>
          <div className="w-16 h-px bg-[#541409] mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
            Discover what sets us apart in the world of luxury jewelry
          </p>
        </div>

        {/* Enhanced Bento Grid - Image Based Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          
          {/* Large Feature - Custom Design (Spans 2 columns, 2 rows) */}
          <div className="lg:col-span-2 lg:row-span-2 overflow-hidden relative rounded-xl group cursor-pointer min-h-[500px] lg:min-h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80"
              alt="Custom Design"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 border-2 border-white/20 backdrop-blur-sm flex items-center justify-center rounded-full">
                  <span className="text-3xl font-light text-white">01</span>
                </div>
                <div className="w-12 h-px bg-white/30"></div>
              </div>
              <h3 className="text-4xl font-light text-white mb-4 tracking-wide">Custom Design</h3>
              <p className="text-white/90 font-light leading-relaxed text-lg max-w-md">
                Work directly with our designers to create bespoke pieces that reflect your unique style and story
              </p>
            </div>
          </div>

          {/* Medium Feature - Quality Assurance */}
          <div className="lg:col-span-1 lg:row-span-2 overflow-hidden relative rounded-xl group cursor-pointer min-h-[500px] lg:min-h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80"
              alt="Quality Assurance"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 border-2 border-white/20 backdrop-blur-sm flex items-center justify-center rounded-full">
                  <span className="text-2xl font-light text-white">02</span>
                </div>
              </div>
              <h3 className="text-3xl font-light text-white mb-3 tracking-wide">Quality Assurance</h3>
              <p className="text-white/90 font-light text-sm leading-relaxed">
                Multiple quality checks ensure perfection at every stage of creation
              </p>
            </div>
          </div>

          {/* Small Features - Spans 1 column, 2 rows */}
          <div className="lg:col-span-1 lg:row-span-2 flex flex-col gap-6">
            {/* Feature 03 */}
            <div className="flex-1 overflow-hidden relative rounded-xl group cursor-pointer min-h-[260px] lg:min-h-[280px]">
              <img
                src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80"
                alt="Ethical Sourcing"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 border-2 border-white/20 backdrop-blur-sm flex items-center justify-center rounded-full">
                    <span className="text-xl font-light text-white">03</span>
                  </div>
                </div>
                <h3 className="text-2xl font-light text-white mb-2 tracking-wide">Ethical Sourcing</h3>
                <p className="text-white/90 font-light text-sm">
                  Complete transparency in our supply chain
                </p>
              </div>
            </div>

            {/* Feature 04 */}
            <div className="flex-1 overflow-hidden relative rounded-xl group cursor-pointer min-h-[260px] lg:min-h-[280px]">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80"
                alt="Expert Craftsmanship"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 border-2 border-white/20 backdrop-blur-sm flex items-center justify-center rounded-full">
                    <span className="text-xl font-light text-white">04</span>
                  </div>
                </div>
                <h3 className="text-2xl font-light text-white mb-2 tracking-wide">Expert Craftsmanship</h3>
                <p className="text-white/90 font-light text-sm">
                  25+ years of masterful artistry
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Additional Features Row */}
        <div className="mb-16">
          <div className="bg-gradient-to-br from-[#541409] to-[#6b1a0d] rounded-xl p-12 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
              <div className="absolute bottom-10 right-10 w-40 h-40 border border-white/20 rounded-full"></div>
            </div>
            
            <div className="relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                {[
                  { num: "01", title: "Lifetime Warranty", description: "Comprehensive lifetime coverage for every piece." },
                  { num: "02", title: "Free Worldwide Shipping", description: "Shipping to 50+ countries with tracking & insurance." },
                  { num: "03", title: "30-Day Returns", description: "Hassle-free returns within 30 days." },
                  { num: "04", title: "Certified Diamonds", description: "GIA-certified diamonds for authenticity." },
                  { num: "05", title: "Personal Consultation", description: "Expert guidance to find your perfect piece." }
                ].map((feature, idx) => (
                  <div key={idx} className="text-center space-y-4">
                    <div className="w-16 h-16 mx-auto border-2 border-white/30 backdrop-blur-sm flex items-center justify-center rounded-full bg-white/10">
                      <span className="text-2xl font-light text-white">{feature.num}</span>
                    </div>
                    <h4 className="text-lg font-light text-white tracking-wide">{feature.title}</h4>
                    <p className="text-sm text-white/80 font-light leading-relaxed">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Trust & Stats Section - NEW */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Customer Satisfaction */}
          <div className="bg-gray-50 rounded-xl p-10 text-center space-y-6 group hover:bg-[#541409] hover:text-white transition-all duration-500 cursor-pointer">
            <div className="w-20 h-20 mx-auto border-2 border-[#541409]/20 rounded-full flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/10 transition-all">
              <Star className="text-[#541409] group-hover:text-white w-10 h-10" strokeWidth={1.5} />
            </div>
            <div className="space-y-2">
              <h3 className="text-5xl font-light text-[#541409] group-hover:text-white">4.9/5</h3>
              <p className="text-sm text-gray-600 group-hover:text-white/80 font-light tracking-wide uppercase">Average Rating</p>
              <p className="text-sm text-gray-500 group-hover:text-white/70 font-light">From 10,000+ reviews</p>
            </div>
          </div>

          {/* Global Reach */}
          <div className="bg-gray-50 rounded-xl p-10 text-center space-y-6 group hover:bg-[#541409] hover:text-white transition-all duration-500 cursor-pointer">
            <div className="w-20 h-20 mx-auto border-2 border-[#541409]/20 rounded-full flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/10 transition-all">
              <Users className="text-[#541409] group-hover:text-white w-10 h-10" strokeWidth={1.5} />
            </div>
            <div className="space-y-2">
              <h3 className="text-5xl font-light text-[#541409] group-hover:text-white">50K+</h3>
              <p className="text-sm text-gray-600 group-hover:text-white/80 font-light tracking-wide uppercase">Happy Customers</p>
              <p className="text-sm text-gray-500 group-hover:text-white/70 font-light">Across 50+ countries</p>
            </div>
          </div>

          {/* Years of Excellence */}
          <div className="bg-gray-50 rounded-xl p-10 text-center space-y-6 group hover:bg-[#541409] hover:text-white transition-all duration-500 cursor-pointer">
            <div className="w-20 h-20 mx-auto border-2 border-[#541409]/20 rounded-full flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/10 transition-all">
              <TrendingUp className="text-[#541409] group-hover:text-white w-10 h-10" strokeWidth={1.5} />
            </div>
            <div className="space-y-2">
              <h3 className="text-5xl font-light text-[#541409] group-hover:text-white">25+</h3>
              <p className="text-sm text-gray-600 group-hover:text-white/80 font-light tracking-wide uppercase">Years Experience</p>
              <p className="text-sm text-gray-500 group-hover:text-white/70 font-light">Crafting excellence</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}