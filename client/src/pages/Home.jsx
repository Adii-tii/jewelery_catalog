import React from "react";
import HeroSection from "../components/homepage/Hero";
import Footer from "../components/homepage/Footer";
import NewArrivals from "../components/homepage/NewArrivals";
import Testimonials from "../components/homepage/Testimonials";
import Features from "../components/homepage/Features";
import ContactUs from "../components/homepage/ContactUs";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <NewArrivals />
      <Features />
      <Testimonials />
      <ContactUs />
      <Footer />
    </div>
  );
}
