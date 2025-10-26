import React from "react";
import Footer from "../components/homepage/Footer";
import Items from "../components/homepage/Items";
import ShopByStyle from "../components/homepage/ShopByStyle";
import FeaturedCollection from "../components/homepage/Catalog/FeaturedCollection";

export default function Catalogue() {
  return (
    <div>
      <div className="bg-gradient-to-br from-[#541409] via-[#6b1a0d] to-[#541409] text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 border border-white/20 rounded-full"></div>
        </div>
        <div className="mx-auto px-4 sm:px-6 max-w-[1400px] text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] mb-4 sm:mb-6 text-white">
            CATALOG
          </h1>
          <div className="w-20 sm:w-24 h-0.5 bg-white/40 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-white/80 font-light text-base sm:text-lg tracking-wider">Timeless Elegance, Crafted to Perfection</p>
        </div>
      </div>
      <FeaturedCollection />
      <Items />
      <ShopByStyle />
      <Footer />
    </div>
  );
}
