import React from "react";
import ProductDetailComponent from "../components/homepage/ProductDetail";
import Footer from "../components/homepage/Footer";
import Navbar from "../components/homepage/Navbar";

export default function ProductDetail() {
  return (
    <div>
      <Navbar pageName="ProductDetail" />
      <ProductDetailComponent />
      <Footer />
    </div>
  );
}
