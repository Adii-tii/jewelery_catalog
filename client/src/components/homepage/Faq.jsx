import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for all jewelry items in original condition with tags and certificates.",
  },
  {
    question: "Do you offer custom designs?",
    answer:
      "Yes, we specialize in custom jewelry design. Contact us to discuss your vision and requirements.",
  },
  {
    question: "What certifications do you provide?",
    answer:
      "All our diamonds come with GIA certificates, and gold items include purity certificates.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping takes 3-5 business days. Express shipping is available for urgent orders.",
  },
  {
    question: "Do you offer ring resizing?",
    answer:
      "Yes, we provide one complimentary resizing within 60 days of purchase on eligible pieces.",
  },
  {
    question: "Is your jewelry hypoallergenic?",
    answer:
      "Most of our pieces are made with nickel-free gold and platinum to ensure they are skin-friendly and hypoallergenic.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Absolutely! Once your order ships, we’ll send you a tracking link so you can follow your package at any time.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="bg-white py-20">
      <div className="max-w-3xl mx-auto px-6">
        <h3 className="text-center text-3xl font-light text-[#5a5a5a] tracking-wide mb-12">
          Frequently Asked Questions
        </h3>

        <div className="divide-y divide-[#e6e0d9]">
          {faqs.map((faq, index) => (
            <div key={index} className="py-5">
              <button
                className="w-full flex items-center justify-between text-left"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <span className="text-[#5a5a5a] font-light tracking-wide text-base">
                  {faq.question}
                </span>

                {openIndex === index ? (
                  <ChevronUp size={20} className="text-[#8b7355]" />
                ) : (
                  <ChevronDown size={20} className="text-[#8b7355]" />
                )}
              </button>

              {openIndex === index && (
                <div className="mt-3 text-sm text-[#5a5a5a]/80 font-light leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-10 py-3 bg-[#8b7355] text-white font-light rounded-md tracking-wide hover:bg-[#7a6449] transition-all shadow-sm">
            View All FAQ
          </button>
        </div>
      </div>
    </section>
  );
}
