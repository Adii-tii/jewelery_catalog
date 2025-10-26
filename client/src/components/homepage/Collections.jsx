import React, { useState } from 'react';
import { Search, SlidersHorizontal, X, Heart, ShoppingBag, Star, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import ProductDetail from './ProductDetail';

export default function CollectionsComponent() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    style: true,
    price: true
  });
  const navigate = useNavigate();

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const categories = ['All', 'Rings', 'Necklaces', 'Bracelets', 'Earrings', 'Mangalsutra', 'Pendants', 'Bangles'];
  const styles = ['All', 'Classic', 'Modern', 'Vintage', 'Bohemian', 'Minimalist', 'Luxury', 'Romantic', 'Bridal'];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesPrice && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#white]">
      {/* Elegant Header */}
      <div className="bg-gradient-to-br from-[#541409] via-[#6b1a0d] to-[#541409] text-white py-12 sm:py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
          <div className="absolute bottom-10 right-20 w-40 h-40 border border-white/20 rounded-full"></div>
        </div>
        <div className="mx-auto px-4 sm:px-6 max-w-[1400px] text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] mb-4 sm:mb-6 text-white">
            COLLECTIONS
          </h1>
          <div className="w-20 sm:w-24 h-0.5 bg-white/40 mx-auto mb-4 sm:mb-6"></div>
          <p className="text-white/80 font-light text-base sm:text-lg tracking-wider">Timeless Elegance, Crafted to Perfection</p>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 py-12 sm:py-16 max-w-[1400px]">
        {/* Search & Filters Bar */}
        <div className="mb-12 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96 group">
            <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 text-[#541409]/40 group-focus-within:text-[#541409] transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search jewelry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 sm:pl-14 pr-4 sm:pr-5 py-3 sm:py-4 bg-white rounded-xl border border-gray-200 focus:outline-none focus:border-[#541409] focus:ring-2 focus:ring-[#541409]/10 transition-all shadow-sm font-light text-sm sm:text-base"
            />
          </div>
          
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(true)}
            className="lg:hidden flex items-center gap-2 px-6 py-3 border-2 border-gray-200 rounded-xl hover:border-[#541409] hover:bg-[#541409]/5 text-[#541409] font-light transition-all duration-300"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Elegant Sidebar */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl sm:rounded-2xl lg:rounded-3xl border border-gray-100 p-6 sm:p-8 sticky top-6 shadow-sm">
              {/* Header */}
              <div className="flex items-center justify-between mb-8 sm:mb-10">
                <div>
                  <h3 className="text-xl sm:text-2xl font-light tracking-wide text-gray-900 mb-1">Filters</h3>
                  <div className="w-10 sm:w-12 h-px bg-[#541409]"></div>
                </div>
                <button 
                  onClick={() => setShowFilters(false)} 
                  className="lg:hidden text-gray-400 hover:text-[#541409] transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Categories Section */}
              <div className="mb-6">
                <button
                  onClick={() => toggleSection('category')}
                  className="flex items-center justify-between w-full mb-4 p-3 -mx-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-gray-200"></div>
                    <h4 className="text-xs font-light text-gray-700 tracking-[0.2em] uppercase">Categories</h4>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className={`text-gray-400 transition-transform duration-300 ${expandedSections.category ? 'rotate-180' : ''}`}
                  />
                </button>
                
                {expandedSections.category && (
                  <div className="flex flex-col gap-3">
                    {categories.map(category => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`relative px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl transition-all duration-300 font-light text-left text-sm sm:text-base group ${
                          selectedCategory === category
                            ? 'bg-[#541409] text-white shadow-lg transform scale-[1.02]'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {category}
                        {selectedCategory === category && (
                          <div className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2">
                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Style Section */}
              <div className="mb-6">
                <button
                  onClick={() => toggleSection('style')}
                  className="flex items-center justify-between w-full mb-4 p-3 -mx-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-gray-200"></div>
                    <h4 className="text-xs font-light text-gray-700 tracking-[0.2em] uppercase">Style</h4>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className={`text-gray-400 transition-transform duration-300 ${expandedSections.style ? 'rotate-180' : ''}`}
                  />
                </button>
                
                {expandedSections.style && (
                  <div className="flex flex-col gap-3">
                    {styles.map(style => (
                      <button
                        key={style}
                        onClick={() => setSelectedStyle(style)}
                        className={`relative px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl sm:rounded-2xl transition-all duration-300 font-light text-left text-sm sm:text-base group ${
                          selectedStyle === style
                            ? 'bg-[#541409] text-white shadow-lg transform scale-[1.02]'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                        }`}
                      >
                        {style}
                        {selectedStyle === style && (
                          <div className="absolute right-4 sm:right-5 top-1/2 -translate-y-1/2">
                            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Price Range Section */}
              <div className="mb-6">
                <button
                  onClick={() => toggleSection('price')}
                  className="flex items-center justify-between w-full mb-4 p-3 -mx-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px bg-gray-200"></div>
                    <h4 className="text-xs font-light text-gray-700 tracking-[0.2em] uppercase">Price Range</h4>
                  </div>
                  <ChevronDown 
                    size={18} 
                    className={`text-gray-400 transition-transform duration-300 ${expandedSections.price ? 'rotate-180' : ''}`}
                  />
                </button>
                
                {expandedSections.price && (
                  <div className="space-y-5">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full h-1.5 bg-gray-100 rounded-full appearance-none cursor-pointer accent-[#541409] hover:accent-[#6b1a0d] transition-all"
                    />
                    <div className="flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-xs text-gray-400 font-extralight tracking-wide uppercase">Min</span>
                        <span className="text-sm font-light text-gray-700">${priceRange[0]}</span>
                      </div>
                      <div className="w-6 h-px bg-gray-200"></div>
                      <div className="flex flex-col items-end">
                        <span className="text-xs text-gray-400 font-extralight tracking-wide uppercase">Max</span>
                        <span className="text-sm font-light text-gray-700">${priceRange[1]}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Clear Filters Button */}
              <button 
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedStyle('All');
                  setPriceRange([0, 10000]);
                }}
                className="w-full py-3 sm:py-4 border-2 border-gray-200 rounded-xl sm:rounded-2xl hover:border-[#541409] hover:bg-[#541409]/5 text-[#541409] font-light transition-all duration-300 tracking-wide text-sm sm:text-base"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-8">
              <p className="text-gray-600 font-light text-sm">
                Showing <span className="font-normal text-[#541409]">{filteredProducts.length}</span> of {products.length} products
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="group cursor-pointer"
                >
                  {/* Image Container */}
                  <div className="relative aspect-square overflow-hidden mb-5 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl">
                    {/* Discount Badge */}
                    {product.discount && (
                      <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-light tracking-wider z-20">
                        {product.discount}
                      </div>
                    )}
                    
                    {/* Product Image */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transform transition-all duration-700 ease-out group-hover:scale-105"
                    />
                    
                    {/* Subtle Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    {/* Quick View Button */}
                    <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <div className="bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-full text-center">
                        <span className="text-xs font-light tracking-widest uppercase text-gray-800">
                          View Details
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Product Info */}
                  <div className="space-y-2 px-1">
                    {/* Category Tag */}
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-px bg-[#541409]/20"></div>
                      <p className="text-xs text-[#541409]/70 font-light tracking-[0.15em] uppercase">
                        {product.category}
                      </p>
                    </div>
                    
                    {/* Product Name */}
                    <h3 className="text-lg font-light text-gray-900 leading-snug tracking-wide group-hover:text-[#541409] transition-colors duration-300">
                      {product.name}
                    </h3>
                    
                    {/* Price */}
                    <div className="flex items-baseline gap-3 pt-1">
                      <p className="text-base font-light text-[#541409]">${product.price}</p>
                      {product.originalPrice && (
                        <p className="text-sm text-gray-400 line-through font-extralight">
                          ${product.originalPrice}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Elegant Pagination */}
            <div className="mt-12 sm:mt-16 md:mt-20 flex justify-center items-center gap-2 sm:gap-3">
              <button className="px-4 sm:px-6 py-2 sm:py-2.5 border border-gray-200 rounded-full hover:border-[#541409] hover:text-[#541409] transition-all font-light text-gray-600 text-xs sm:text-sm">
                Previous
              </button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-[#541409] text-white rounded-full font-light shadow-sm transition-all duration-300 hover:scale-110 text-sm">1</button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center border border-gray-200 text-gray-600 rounded-full hover:border-[#541409] hover:text-[#541409] transition-all font-light text-sm">2</button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center border border-gray-200 text-gray-600 rounded-full hover:border-[#541409] hover:text-[#541409] transition-all font-light text-sm">3</button>
              <button className="px-4 sm:px-6 py-2 sm:py-2.5 border border-gray-200 rounded-full hover:border-[#541409] hover:text-[#541409] transition-all font-light text-gray-600 text-xs sm:text-sm">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
