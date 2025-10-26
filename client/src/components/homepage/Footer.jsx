import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'About Us', href: '#about' },
    { name: 'Collections', href: '#collections' },
    { name: 'Our Story', href: '#story' },
    { name: 'Careers', href: '#careers' }
  ];

  const customerService = [
    { name: 'Contact Us', href: '#contact' },
    { name: 'Shipping & Returns', href: '#shipping' },
    { name: 'Size Guide', href: '#size-guide' },
    { name: 'Care Instructions', href: '#care' }
  ];

  const policies = [
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms of Service', href: '#terms' },
    { name: 'Refund Policy', href: '#refund' },
    { name: 'Cookie Policy', href: '#cookies' }
  ];

  return (
    <footer className="bg-[#541409] text-white">
      {/* Main Footer Content */}
      <div className=" mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div>
            <h3 className="text-3xl font-light tracking-[0.3em] mb-6">NYMIRA</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
              Crafting timeless elegance through exquisite jewelry. Each piece tells a story of luxury, artistry, and sophistication.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white/70 hover:text-white transition-colors duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors duration-300">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-light tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors duration-300 text-sm font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-light tracking-wider mb-6">Customer Service</h4>
            <ul className="space-y-3">
              {customerService.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors duration-300 text-sm font-light"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-light tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span className="font-light">123 Luxury Avenue, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-white/70 text-sm">
                <Phone size={18} className="flex-shrink-0" />
                <span className="font-light">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-white/70 text-sm">
                <Mail size={18} className="flex-shrink-0" />
                <span className="font-light">hello@nymira.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-12 pt-12 border-t border-white/10">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-light tracking-wider mb-3">Subscribe to Our Newsletter</h4>
            <p className="text-white/70 text-sm mb-6 font-light">
              Be the first to know about new collections and exclusive offers
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/50 focus:outline-none focus:border-white/40 transition-colors duration-300"
              />
              <button className="px-8 py-3 bg-white text-gray-800 rounded-full font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className=" mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm font-light">
              © 2025 NYMIRA. All rights reserved.
            </p>
            <div className="flex gap-6">
              {policies.map((policy, index) => (
                <a
                  key={policy.name}
                  href={policy.href}
                  className="text-white/60 hover:text-white transition-colors duration-300 text-sm font-light"
                >
                  {policy.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}