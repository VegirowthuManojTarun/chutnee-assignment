import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      {/* Top contact bar */}
      <div className="contact-banner">
        <div className="contact-details">
          <span className="location-info">
            <img src="/assets/location.png" alt="location" />
            124 THE BROADWAY, SOUTHALL, LONDON, UB1 1QF
          </span>
          <span className="phone-info">
            <img src="/assets/phone.png" alt="phone" />
            02085711688
          </span>
        </div>
        <div className="social-links">
          <img src="/assets/snapchat.png" alt="Snapchat" />
          <img src="/assets/instagram.png" alt="Instagram" />
          <img src="/assets/tiktok.png" alt="TikTok" />
        </div>
      </div>

      {/* Main navigation */}
      <nav className="main-navbar">
        <div className="brand-section">
          <img
            src="/assets/logo1.png"
            alt="Brand Logo"
            className="brand-icon"
          />
          <img
            src="/assets/logo.png"
            alt="Chutnee Brand"
            className="brand-text"
          />
        </div>

        <div
          className={`navigation-menu ${isMobileMenuOpen ? "menu-active" : ""}`}
        >
          <a href="#story" className="nav-link">
            OUR STORY
          </a>
          <a href="#menu" className="nav-link">
            MENU
          </a>
          <a href="#tea" className="nav-link">
            AFTERNOON TEA
          </a>
          <a href="#events" className="nav-link">
            EVENTS
          </a>
          <a href="#family" className="nav-link">
            CHUTNÉE FAMILY
          </a>
          <a href="#contact" className="nav-link">
            CONTACT
          </a>
        </div>

        <a href="#booking" className="reservation-button">
          RESERVATION <span className="button-arrow">{">"}</span>
        </a>

        <button className="mobile-toggle" onClick={toggleMobileMenu}>
          ☰
        </button>
      </nav>
    </>
  );
};

export default Navbar;
