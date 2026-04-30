import React from "react";
import "../style/Footer.css";
import logo from "../assets/logo1.png";

const Footer = () => {
  return (
    <footer className="footer-modern">
      <div className="container footer-modern-container">

        {/* Brand */}
        <div className="footer-brand-center">
          <img src={logo} alt="logo" />
          <p>
            Engineering excellence in heavy machinery, truck services, and industrial solutions across India.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links-modern">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#departments">Departments</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-contact-modern">
          <p>+91 81130 07755</p>
          <p>info@steadgeo.com</p>
        </div>

        {/* Bottom */}
        <div className="footer-bottom-modern">
          <p>© {new Date().getFullYear()} STEADGEO. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;