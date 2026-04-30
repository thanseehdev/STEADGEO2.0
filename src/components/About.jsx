import React, { useEffect, useRef, useState } from "react";
import "../style/About.css";
import img1 from "../assets/about.png";
import img2 from "../assets/about1.png";

const About = () => {
  const [stats, setStats] = useState({
    experience: 0,
    projects: 0,
    quality: 0,
  });

  const [startAnimation, setStartAnimation] = useState(false);
  const aboutRef = useRef(null);

  // 👇 Detect when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartAnimation(true);
          observer.disconnect(); // run only once
        }
      },
      { threshold: 0.4 } // trigger when 40% visible
    );

    if (aboutRef.current) {
      observer.observe(aboutRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // 👇 Count animation
 useEffect(() => {
  if (!startAnimation) return;

  let startTime = null;
  const duration = 2000;

  const animate = (currentTime) => {
    if (!startTime) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);

    setStats({
      experience: Math.floor(progress * 10),
      projects: Math.floor(progress * 500),
      quality: Math.floor(progress * 100),
    });

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };

  requestAnimationFrame(animate);
}, [startAnimation]);

  return (
    <section className="about section-padding" id="about" ref={aboutRef}>
      <div className="container about-grid">
        <div className="about-content">
          <span className="section-badge">Who We Are</span>
          <h2 className="section-title">
            Engineering Excellence with a Focus on Reliability
          </h2>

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

          {/* ✅ Animated Stats */}
          <div className="about-stats">
            <div className="stat-item">
              <span className="stat-number">
                {startAnimation ? stats.experience : 0}+
              </span>
              <span className="stat-label">Years Experience</span>
            </div>

            <div className="stat-item">
              <span className="stat-number">
                {startAnimation ? stats.projects : 0}+
              </span>
              <span className="stat-label">Projects Done</span>
            </div>

            <div className="stat-item">
              <span className="stat-number">
                {startAnimation ? stats.quality : 0}%
              </span>
              <span className="stat-label">Quality Commitment</span>
            </div>
          </div>
        </div>

        <div className="about-visuals">
          <div className="image-stack">
            <div className="image-stack-item image-stack-item-top">
              <img src={img1} alt="Workshop" />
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

