
import React from "react";
import "../style/SparesPage.css";

// Import logos
import jcb from "../assets/jcb.png";
import cat from "../assets/cat.png";
import hyundai from "../assets/hyundai.png";
import kobelco from "../assets/kobelco.png";
import hitachi from "../assets/hitachi.png";

const brands = [
  { name: "JCB", logo: jcb },
  { name: "CAT", logo: cat },
  { name: "Hyundai", logo: hyundai },
  { name: "Kobelco", logo: kobelco },
  { name: "Hitachi", logo: hitachi },
];

export default function SparesPage() {
  return (
    <section className="spares section-padding" id="spares">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Spare Parts</span>
          <h2 className="section-title">Genuine Machinery Spares & Parts</h2>
          <p className="section-desc">
            We supply a comprehensive range of genuine spare parts for major heavy machinery brands, ensuring reliability and long-term performance.
          </p>
        </div>

        <div className="brands-grid">
          {brands.map((brand, index) => (
            <div className="brand-card" key={index}>
              <div className="brand-logo-wrapper">
                <img src={brand.logo} alt={brand.name} />
              </div>
              <span className="brand-name">{brand.name}</span>
            </div>
          ))}
        </div>

        <div className="spares-cta-box">
          <div className="spares-cta-content">
            <h3>Need a Specific Part?</h3>
            <p>Our inventory is updated regularly. If you don't see what you need, contact us for special orders.</p>
          </div>
          <a href="tel:+918113007755" className="btn btn-primary">
            Call for Inquiry: +91 81130 07755
          </a>
        </div>
      </div>
    </section>
  );
}