import React from "react";
import "../style/About.css";
import img1 from "../assets/about.png";
import img2 from "../assets/about1.png";
import img3 from "../assets/about2.png";

const About = () => {
  return (
    <section className="about section-padding" id="about">
      <div className="container about-grid">
        <div className="about-content">
          <span className="section-badge">Who We Are</span>
          <h2 className="section-title">Engineering Excellence with a Focus on Reliability</h2>
          <p className="about-lead">
            STEADGEO Engineering & Projects is a professionally managed engineering firm specializing in heavy machinery, truck services, and precision fabrication.
          </p>
          
          <div className="about-features">
            <div className="about-feature-item">
              <div className="feature-icon">✔</div>
              <div className="feature-text">
                <strong>Advanced Infrastructure:</strong> Equipped with lathe machinery, line boring systems, and hydraulic presses.
              </div>
            </div>
            <div className="about-feature-item">
              <div className="feature-icon">✔</div>
              <div className="feature-text">
                <strong>Multi-Brand Expertise:</strong> Specialized servicing for MAN, Eicher, Tata, and Mahindra vehicles.
              </div>
            </div>
            <div className="about-feature-item">
              <div className="feature-icon">✔</div>
              <div className="feature-text">
                <strong>Quality Assurance:</strong> Delivering high-precision solutions with a strong focus on safety and durability.
              </div>
            </div>
          </div>

          <p className="about-text">
            We serve industries across construction, logistics, mining, and infrastructure, providing specialized maintenance and rehabilitation for critical equipment.
          </p>
          
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">10+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Projects Done</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Quality Commitment</span>
            </div>
          </div>
        </div>

        <div className="about-visuals">
          <div className="image-stack">
            <div className="image-stack-item image-stack-item-top">
              <img src={img1} alt="Workshop Workshop" />
            </div>
            <div className="image-stack-item image-stack-item-bottom">
              <img src={img2} alt="Engineering Machinery" />
            </div>
            <div className="image-accent"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

