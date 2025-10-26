import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Calendar } from "lucide-react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us! We will get back to you soon.");
  };

  return (
    <section className="bg-white py-28" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-gray-50 rounded-full border border-gray-200 text-xs font-light tracking-[0.2em] uppercase text-gray-600 mb-6">
            Get in Touch
          </div>
          <h2 className="text-5xl md:text-6xl font-light tracking-wide text-gray-900 mb-6">
            Contact Us
          </h2>
          <div className="w-16 h-px bg-[#541409] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
            We'd love to assist you. Reach out for custom design requests, appointments, or order support.
          </p>
        </div>

        {/* Hero Image Section */}
        <div className="mb-20">
          <div className="relative h-96 rounded-3xl overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1600&q=80"
              alt="Contact NYMIRA"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 right-0 p-12">
              <div className="max-w-2xl">
                <h3 className="text-4xl font-light text-white mb-4 tracking-wide">
                  Let's Create Something Extraordinary
                </h3>
                <p className="text-white/90 font-light text-lg leading-relaxed">
                  Schedule a consultation or visit our showroom to explore our exclusive collection
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Form Section */}
          <div className="space-y-8">
            <div className="mb-6">
              <h3 className="text-2xl font-light tracking-wide text-gray-900 mb-2">Send us a message</h3>
              <div className="w-12 h-px bg-[#541409]"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-light tracking-wide text-gray-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:border-[#541409] focus:ring-2 focus:ring-[#541409]/10 outline-none transition-all font-light hover:border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-light tracking-wide text-gray-700">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:border-[#541409] focus:ring-2 focus:ring-[#541409]/10 outline-none transition-all font-light hover:border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-light tracking-wide text-gray-700">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  onChange={handleChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:border-[#541409] focus:ring-2 focus:ring-[#541409]/10 outline-none transition-all font-light hover:border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-light tracking-wide text-gray-700">
                  Subject *
                </label>
                <select
                  name="subject"
                  onChange={handleChange}
                  required
                  className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:border-[#541409] focus:ring-2 focus:ring-[#541409]/10 outline-none transition-all font-light hover:border-gray-300 bg-white"
                >
                  <option value="">Select an option</option>
                  <option>General Inquiry</option>
                  <option>Custom Design</option>
                  <option>Purchase Inquiry</option>
                  <option>Book Appointment</option>
                  <option>Customer Support</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-light tracking-wide text-gray-700">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows="5"
                  required
                  onChange={handleChange}
                  className="w-full border-2 border-gray-200 rounded-xl px-5 py-4 focus:border-[#541409] focus:ring-2 focus:ring-[#541409]/10 outline-none transition-all font-light resize-none hover:border-gray-300"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#541409] text-white py-5 rounded-xl font-light tracking-wide hover:bg-[#6b1a0d] transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <MessageSquare size={18} />
                Send Message
                <Send size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="mb-6">
              <h3 className="text-2xl font-light tracking-wide text-gray-900 mb-2">Get in touch</h3>
              <div className="w-12 h-px bg-[#541409]"></div>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                <div className="w-12 h-12 border-2 border-[#541409]/20 rounded-full flex items-center justify-center group-hover:border-[#541409] transition-colors">
                  <Phone className="text-[#541409]" size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-light tracking-wide uppercase text-gray-500 mb-1">Phone</h4>
                  <p className="font-light text-gray-900 text-lg">+1 (555) 123-4567</p>
                  <p className="font-light text-gray-600 text-sm mt-1">
                    <Clock size={14} className="inline mr-1" />
                    Mon-Sat, 9AM-6PM
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                <div className="w-12 h-12 border-2 border-[#541409]/20 rounded-full flex items-center justify-center group-hover:border-[#541409] transition-colors">
                  <Mail className="text-[#541409]" size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-light tracking-wide uppercase text-gray-500 mb-1">Email</h4>
                  <p className="font-light text-gray-900 text-lg">support@nymira.com</p>
                  <p className="font-light text-gray-600 text-sm mt-1">
                    Replies within 24 hours
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-5 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group">
                <div className="w-12 h-12 border-2 border-[#541409]/20 rounded-full flex items-center justify-center group-hover:border-[#541409] transition-colors">
                  <MapPin className="text-[#541409]" size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-light tracking-wide uppercase text-gray-500 mb-1">Address</h4>
                  <p className="font-light text-gray-900 text-base">
                    123 Luxury Avenue, New York, NY
                  </p>
                  <p className="font-light text-gray-600 text-sm mt-1 flex items-center gap-1">
                    <Calendar size={14} />
                    By appointment only
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border-2 border-gray-200 h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1234567890123"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="NYMIRA Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}