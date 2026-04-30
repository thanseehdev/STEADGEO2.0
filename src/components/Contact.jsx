
import React, { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import "../style/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `New Inquiry from ${formData.name}`;
    const body = `Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

Message:
${formData.message}`;

    window.location.href = `mailto:info@steadgeo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact" id="contact">
      <div className="container contact-grid">

        {/* LEFT */}
        <div className="contact-info">
          <span className="section-badge">Contact Us</span>
          <h2 className="section-title">Get in Touch with Our Experts</h2>

          <p className="contact-desc">
            Have a project in mind or need technical assistance? Reach out to us.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon-box">
                <Phone size={20} />
              </div>
              <div>
                <h3>Call Us</h3>
                <p>+91 99999 99999</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div>
                <h3>Email Us</h3>
                <p>info@steadgeo.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon-box">
                <MapPin size={20} />
              </div>
              <div>
                <h3>Visit Us</h3>
                <p>Industrial Area, Bengaluru, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit} className="modern-form">

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange}/>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" required value={formData.phone} onChange={handleChange}/>
              </div>

              <div className="form-group">
                <label>Email</label>
                <input type="email" name="email" required value={formData.email} onChange={handleChange}/>
              </div>
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea name="message" rows="5" required value={formData.message} onChange={handleChange}/>
            </div>

            <button type="submit" className="btn">Send Message</button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
