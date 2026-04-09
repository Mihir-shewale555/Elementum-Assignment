import React from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import HeroSection from "./components/HeroSection";
import HeroSection2 from "./components/HeroSection2";
import OfferSection from "./components/OfferSection";
import Footer from "./components/Footer";
import Testimonial2 from "./components/Testimonial2";

const App = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <HeroSection />
      <HeroSection2 />
      <OfferSection />
      <Testimonial2/>
      <Footer/>
    </div>
  );
};

export default App;
