import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-wrapper">
      <img
        src="/assets/hero.png"
        alt="Chutnee Restaurant Hero"
        className="hero-background"
      />
      <div className="hero-text-content">
        <h1 className="hero-title">
          WELCOME TO <br /> CHUTNEE
        </h1>
        <div className="action-buttons">
          <button className="primary-btn menu-btn">VIEW MENU</button>
          <button className="primary-btn booking-btn">BOOK A TABLE</button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
