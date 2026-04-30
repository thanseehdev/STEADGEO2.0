import React from "react";
import { Truck, Settings, Hammer, RefreshCw, Zap, Wrench, ShoppingBag, ArrowRight } from "lucide-react";
import "../style/Services.css";

import s1 from "../assets/multipletruckservice.png";
import s2 from "../assets/lathmachenary.png";
import s3 from "../assets/velding.png";
import s4 from "../assets/rehab.jpeg";
import s5 from "../assets/200mt.png";
import s6 from "../assets/spareparts.png";
import s7 from "../assets/spareparts.png";

const services = [
  {
    title: "Truck Services",
    subtitle: "Multi-Branded Support",
    desc: "Comprehensive maintenance for MAN, Eicher, Tata, and Mahindra heavy vehicles.",
    image: s1,
    icon: <Truck size={20} />,
  },
  {
    title: "Lathe & Fabrication",
    subtitle: "Precision Engineering",
    desc: "High-accuracy lathe machining and custom fabrication for industrial applications.",
    image: s2,
    icon: <Settings size={20} />,
  },
  {
    title: "Denting & Painting",
    subtitle: "Body Restoration",
    desc: "Premium bodywork, welding, and high-quality painting for heavy machinery.",
    image: s3,
    icon: <Hammer size={20} />,
  },
  {
    title: "Equipment Re-hab",
    subtitle: "Full Overhaul",
    desc: "Rehabilitation solutions for excavators, transit mixers, and concrete pumps.",
    image: s4,
    icon: <RefreshCw size={20} />,
  },
  {
    title: "Engine Re-building",
    subtitle: "Technical Precision",
    desc: "Advanced engine rebuilding, line boring, and precision facing services.",
    image: s5,
    icon: <Zap size={20} />,
  },
  {
    title: "Hydraulic Press",
    subtitle: "Heavy-Duty Operations",
    desc: "200 MT hydraulic press services and professional hose crimping.",
    image: s6,
    icon: <Wrench size={20} />,
  },
  {
    title: "Spare Parts",
    subtitle: "Genuine Inventory",
    desc: "Authorized dealer for genuine parts, AdBlue, and premium lubricants.",
    image: s7,
    icon: <ShoppingBag size={20} />,
  },
];

export default function Services() {
  return (
    <section className="services section-padding" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Our Services</span>
          <h2 className="section-title">Specialized Engineering & Technical Solutions</h2>
          <p className="section-desc">
            We provide a wide range of specialized services to keep your heavy machinery and fleet running at peak performance.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-img">
                <img src={service.image} alt={service.title} />
                <div className="service-icon-box">
                  {service.icon}
                </div>
              </div>
              <div className="service-info">
                <span className="service-category">{service.subtitle}</span>
                <h3 className="service-name">{service.title}</h3>
                <p className="service-text">{service.desc}</p>
                <a href="#contact" className="service-cta">
                  Learn More <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}