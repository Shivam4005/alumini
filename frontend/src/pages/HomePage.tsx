import React from "react";
import "../css/HomePage.css"
import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import FeaturesSection from "../components/FeaturesSection";
import Footer from "../components/Footer";
import Subscribe from "../components/Subscribe";

function HomePage() {
  return (
    <div className="sections">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <Subscribe />
      <Footer />
    </div>
  );
}

export default HomePage