import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ShopByStyle() {
  const styles = [
    {
      id: 1,
      name: 'Classic',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80',
      description: 'Timeless elegance',
      count: '120+ pieces'
    },
    {
      id: 2,
      name: 'Modern',
      image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=400&q=80',
      description: 'Contemporary designs',
      count: '85+ pieces'
    },
    {
      id: 3,
      name: 'Vintage',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
      description: 'Retro charm',
      count: '65+ pieces'
    },
    {
      id: 4,
      name: 'Bohemian',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80',
      description: 'Free-spirited style',
      count: '95+ pieces'
    },
    {
      id: 5,
      name: 'Minimalist',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80',
      description: 'Clean simplicity',
      count: '70+ pieces'
    },
    {
      id: 6,
      name: 'Luxury',
      image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=400&q=80',
      description: 'Opulent grandeur',
      count: '45+ pieces'
    },
    {
      id: 7,
      name: 'Romantic',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80',
      description: 'Soft femininity',
      count: '80+ pieces'
    },
    {
      id: 8,
      name: 'Bridal',
      image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&q=80',
      description: 'Wedding elegance',
      count: '110+ pieces'
    }
  ];

  return (
    <section className="bg-white py-28" id="shop-by-style">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-gray-50 rounded-full border border-gray-200 text-xs font-light tracking-[0.2em] uppercase text-gray-600 mb-6">
            Shop by Style
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-wide text-gray-900 mb-6">
            Discover Your Style
          </h2>
          <div className="w-16 h-px bg-[#541409] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
            Find your perfect jewelry style with our curated collections designed for every personality and occasion
          </p>
        </div>

        {/* Style Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {styles.map((style) => (
            <Link
              key={style.id}
              to="/collection"
              className="group"
            >
              {/* Image Container */}
              <div className="relative aspect-square rounded-2xl sm:rounded-3xl overflow-hidden mb-3 sm:mb-4 bg-gradient-to-br from-gray-50 to-gray-100">
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Subtle Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Hover Badge */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-white/95 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-center">
                    <span className="text-[10px] sm:text-xs font-light tracking-wider uppercase text-gray-800">
                      View Collection
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Info */}
              <div className="space-y-1 sm:space-y-2">
                <div className="flex items-center gap-2 mb-0.5 sm:mb-1">
                  <div className="w-4 sm:w-6 h-px bg-[#541409]/20"></div>
                  <span className="text-[10px] sm:text-xs font-light tracking-[0.1em] sm:tracking-[0.15em] uppercase text-gray-500">
                    {style.count}
                  </span>
                </div>
                <h3 className="text-sm sm:text-base md:text-lg font-light text-gray-900 tracking-wide group-hover:text-[#541409] transition-colors duration-300">
                  {style.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-light">
                  {style.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Style Quiz CTA */}
        <div className="mt-20 bg-gradient-to-br from-gray-50 to-white rounded-3xl overflow-hidden border border-gray-200">
          <div className="p-12 md:p-16">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <div className="inline-block px-4 py-2 bg-white rounded-full border border-gray-200 text-xs font-light tracking-[0.2em] uppercase text-gray-600 mb-4">
                Style Quiz
              </div>
              <h3 className="text-3xl md:text-4xl font-light text-gray-900 tracking-wide">
                Discover Your Signature Look
              </h3>
              <p className="text-gray-600 font-light leading-relaxed max-w-xl mx-auto">
                Not sure which style suits you best? Take our personalized style quiz to discover jewelry that perfectly matches your personality and lifestyle.
              </p>
              <Link 
                to="/collection"
                className="inline-flex items-center gap-3 bg-[#541409] text-white px-8 py-4 rounded-2xl font-light tracking-wide hover:bg-[#6b1a0d] transition-all duration-300 group"
              >
                <span>Take Style Quiz</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}