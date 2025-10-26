import React from 'react';

export default function AboutUs() {
  const values = [
    {
      title: "Heritage of Craft",
      description:
        "Rooted in artisanal mastery, each piece is handcrafted through techniques passed down for generations."
    },
    {
      title: "Ethically Sourced",
      description:
        "We ensure responsible sourcing — from conflict-free gems to recycled precious metals."
    },
    {
      title: "Timeless Design",
      description:
        "Our jewelry transcends trends — created to be cherished for a lifetime and beyond."
    },
    {
      title: "Personal Experience",
      description:
        "Every design tells a story — yours. We craft custom pieces that honor your most meaningful moments."
    }
  ];

  const processSteps = [
    "Inspiration & Story",
    "Material Curation",
    "Handcrafted Precision",
    "Final Polishing & Quality"
  ];

  return (
    <section id="about" className="bg-white text-[#2c2c2c] overflow-hidden">

      {/* Section 1 — Story Banner */}
      <div
        className="relative min-h-screen bg-cover bg-center flex items-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1600&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-5xl mx-auto px-6 text-white text-center">
          <h1 className="text-6xl md:text-7xl font-light tracking-wider mb-8">
            Crafted with Purpose
          </h1>
          <p className="text-lg md:text-2xl font-light leading-relaxed max-w-3xl mx-auto">
            NYMIRA began with a dream to merge emotion with art. Each creation is a
            reflection of passion, luxury, and the extraordinary moments that define us.
          </p>
        </div>
      </div>

      {/* Section 2 — Mission & Vision */}
      <div className="px-6 py-28 max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-light mb-6 tracking-wide">Our Mission</h2>
          <p className="text-lg font-extralight leading-relaxed text-[#4b4b4b]">
            To create jewelry that lives beyond beauty—capturing stories, connection,
            and legacy in every detail. We are committed to sustainability and
            preserving the true art of craftsmanship.
          </p>
        </div>
        <div>
          <h2 className="text-4xl font-light mb-6 tracking-wide">Our Vision</h2>
          <p className="text-lg font-extralight leading-relaxed text-[#4b4b4b]">
            To inspire the world to value slow luxury — pieces that are meaningful,
            personal, and made to transcend generations.
          </p>
        </div>
      </div>

      {/* Section 3 — Values */}
      <div className="bg-[#f8f6f3] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-4xl font-light text-center mb-20 tracking-wide">
            What Defines Us
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-14">
            {values.map((value, index) => (
              <div key={index} className="space-y-4 group">
                <h4 className="text-xl font-light tracking-wide group-hover:text-[#a0886e] transition-colors">
                  {value.title}
                </h4>
                <p className="text-sm font-light text-[#5c5c5c] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 4 — Numbers */}
      <div className="py-24 px-6 max-w-6xl mx-auto text-center grid grid-cols-2 md:grid-cols-4 gap-y-16">
        {[
          ["25+", "Years of Expertise"],
          ["10K+", "Lifelong Customers"],
          ["600+", "Exclusive Jewelry Designs"],
          ["Global", "Loved Worldwide"]
        ].map(([num, label], i) => (
          <div key={i}>
            <div className="text-6xl font-extralight text-[#a0886e] mb-3">{num}</div>
            <div className="text-sm tracking-widest font-light uppercase text-[#434343]">
              {label}
            </div>
          </div>
        ))}
      </div>

      {/* Section 5 — How We Work */}
      <div className="px-6 py-32 max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h3 className="text-4xl font-light mb-10 tracking-wide">
            The Art of Making
          </h3>
          <ul className="space-y-6">
            {processSteps.map((step, i) => (
              <li
                key={i}
                className="text-lg font-extralight border-b border-[#dcd5cc]/50 pb-4"
              >
                {i + 1}. {step}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-xl">
          <img
            src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=1600&q=80"
            alt="Crafting Jewelry"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Section 6 — Brand Statement */}
      <div className="relative py-44 bg-[#111] text-white text-center">
        <h3 className="text-5xl md:text-6xl font-light max-w-4xl mx-auto leading-tight">
          Jewelry that becomes <span className="text-[#a0886e]">part of you</span>.
        </h3>
        <p className="text-lg mt-8 font-extralight opacity-80 max-w-3xl mx-auto">
          Made with integrity, crafted for legacy.
        </p>
      </div>
    </section>
  );
}
