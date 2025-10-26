import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Heart, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar( {pageName}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Catalog', href: '/catalogue' },
    { name: 'About us', href: '/about' },
    { name: 'Collections', href: '/collection' },
    { name: 'Contact', href: '/#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/20' 
        : 'bg-transparent'
    }`}>
      <div className=" mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className={`text-2xl font-light tracking-[0.3em] transition-colors duration-300 ${
            isScrolled ? 'text-gray-800' : pageName === 'ProductDetail' ? 'text-black' : 'text-white'
          }`}>
            NYMIRA
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <a
                  key={link.name}
                  href={link.href}
                  className={`transition-all duration-300 text-sm tracking-wide font-light hover:scale-105 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-gray-900' 
                      : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ) : link.href === '/#contact' ? (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={(e) => {
                    if (window.location.pathname !== '/') {
                      e.preventDefault();
                      navigate('/');
                      setTimeout(() => {
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }}
                  className={`transition-all duration-300 text-sm tracking-wide font-light hover:scale-105 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-gray-900' 
                      : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`transition-all duration-300 text-sm tracking-wide font-light hover:scale-105 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-gray-900' 
                      : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              )
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-6">
            <button className={`transition-all duration-300 hidden md:block hover:scale-110 ${
              isScrolled 
                ? 'text-gray-700 hover:text-gray-900' 
                : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
            }`}>
              <Search size={20} />
            </button>
            <button className={`transition-all duration-300 hover:scale-110 ${
              isScrolled 
                ? 'text-gray-700 hover:text-gray-900' 
                : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
            }`}>
              <Heart size={20} />
            </button>
            <button className={`transition-all duration-300 hover:scale-110 ${
              isScrolled 
                ? 'text-gray-700 hover:text-gray-900' 
                : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
            }`}>
              <User size={20} />
            </button>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden transition-all duration-300 hover:scale-110 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-gray-900' 
                  : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden mt-6 pb-4 border-t pt-4 transition-all duration-300 ${
            isScrolled 
              ? 'border-gray-200/20' 
              : 'border-white/20'
          }`}>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                link.href.startsWith('#') ? (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`transition-all duration-300 text-sm tracking-wide font-light hover:scale-105 ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-gray-900' 
                        : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ) : link.href === '/#contact' ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={(e) => {
                      setIsMenuOpen(false);
                      if (window.location.pathname !== '/') {
                        e.preventDefault();
                        navigate('/');
                        setTimeout(() => {
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      }
                    }}
                    className={`transition-all duration-300 text-sm tracking-wide font-light hover:scale-105 ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-gray-900' 
                        : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`transition-all duration-300 text-sm tracking-wide font-light hover:scale-105 ${
                      isScrolled 
                        ? 'text-gray-700 hover:text-gray-900' 
                        : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' : 'text-white/90 hover:text-white'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <button className={`transition-all duration-300 text-left flex items-center gap-2 hover:scale-105 ${
                isScrolled 
                  ? 'text-gray-700 hover:text-gray-900' 
                  : pageName === 'ProductDetail' ? 'text-black hover:text-gray-900' :  'text-white/90 hover:text-white'
              }`}>
                <Search size={18} />
                <span className="text-sm tracking-wide font-light">Search</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
