import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-content">
        <div className="brand-logo-section">
          <img
            src="/assets/logo1.png"
            alt="Chutnee Logo"
            className="footer-brand-logo"
          />
          <span className="footer-brand-text">CHUTNÉE</span>
        </div>

        <ul className="footer-navigation-links">
          <li>
            <a href="#story">OUR STORY</a>
          </li>
          <li>
            <a href="#menu">MENU</a>
          </li>
          <li>
            <a href="#tea">AFTERNOON TEA</a>
          </li>
          <li>
            <a href="#events">EVENTS</a>
          </li>
          <li>
            <a href="#family">CHUTNÉE FAMILY</a>
          </li>
          <li>
            <a href="#contact">CONTACT</a>
          </li>
        </ul>

        <div className="footer-contact-info">
          <div className="contact-item">
            <img src="/assets/location.png" alt="" className="contact-icon" />
            124 THE BROADWAY, SOUTHALL, LONDON, UB1 1QF
          </div>
          <div className="contact-item">
            <img src="/assets/phone.png" alt="" className="contact-icon" />
            02085711688
          </div>
        </div>

        <div className="footer-social-media">
          <img
            src="/assets/instagram.png"
            alt="Instagram"
            className="social-icon"
          />
          <img
            src="/assets/snapchat.png"
            alt="Snapchat"
            className="social-icon"
          />
          <img src="/assets/tiktok.png" alt="TikTok" className="social-icon" />
        </div>
      </div>

      <div className="footer-copyright">
        COPYRIGHT 2024 © ALL RIGHT RESERVED. DEVELOPED BY FO0OD.AI
      </div>
    </footer>
  );
};

export default Footer;
