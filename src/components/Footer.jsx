import React from "react";
import "../style/Footer.css";
import logo from "../assets/logo1.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={logo} alt="Steadgeo Logo" className="footer-logo-img" />
          <p className="footer-brand-text">
            STEADGEO Engineering & Projects delivers professional engineering solutions, heavy machinery maintenance, and industrial spares across India.
          </p>
        </div>

        <div className="footer-links">
          <h4>Company</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Solutions</h4>
          <ul>
            <li><a href="#departments">Departments</a></li>
            <li><a href="#spares">Spares & Parts</a></li>
            <li><a href="#home">Heavy Machinery</a></li>
            <li><a href="#home">Truck Services</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Office</h4>
          <p>Industrial Area, Phase II</p>
          <p>Bengaluru, India</p>
          <p className="footer-phone">+91 81130 07755</p>
          <p className="footer-email">info@steadgeo.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© {new Date().getFullYear()} STEADGEO Engineering & Projects. All Rights Reserved.</p>
          <div className="footer-legal">
            <a href="#home">Privacy Policy</a>
            <a href="#home">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;