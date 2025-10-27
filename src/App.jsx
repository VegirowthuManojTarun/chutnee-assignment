import React from "react";
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import LandingPage from "./components/LandingPage/LandingPage";
import AboutUs from "./components/AboutUs/AboutUs";
import BestSeller from "./components/BestSeller/BestSeller";
import Reservation from "./components/Reservation/Reservation";
import ShareExperience from "./components/ShareExperience/ShareExperience";
import OurGallery from "./components/OurGallery/OurGallery";
import Footer from "./components/Footer/Footer";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <HeroSection />
      <AboutUs />
      <LandingPage />
      <BestSeller />
      <Reservation />
      <ShareExperience />
      <OurGallery />
      <Footer />
    </div>
  );
}

export default App;
