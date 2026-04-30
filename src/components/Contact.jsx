

// import React from "react";
// import "../style/Contact.css";
// import contactBg from "../assets/manufature.png";

// const Contact = () => {
//   return (
//     <section className="contact-section">
//       <div className="contact-wrapper">

//         {/* LEFT IMAGE */}
//         <div className="contact-image">
//           <img src={contactBg} alt="Engineering" />
//         </div>

//         {/* RIGHT FORM */}
//         <div className="contact-form-container">
//           <h2>Contact Us</h2>
//           <p>
//             Reach out to <strong>STEADGEO Engineering & Projects</strong> for
//             professional engineering solutions and project support.
//           </p>

//           <form className="contact-form">
//             <div className="input-group">
//               <input type="text" required />
//               <label>Name</label>
//             </div>

//             <div className="input-group">
//               <input type="tel" required />
//               <label>Phone</label>
//             </div>

//             <div className="input-group">
//               <textarea required></textarea>
//               <label>Message</label>
//             </div>

//             <button type="submit">Send Message</button>
//           </form>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Contact;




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
    const body = `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    window.location.href = `mailto:info@steadgeo.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact section-padding" id="contact">
      <div className="container contact-grid">
        <div className="contact-info">
          <span className="section-badge">Contact Us</span>
          <h2 className="section-title">Get in Touch with Our Experts</h2>
          <p className="contact-desc">
            Have a project in mind or need technical assistance? Reach out to us, and our team will get back to you shortly.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon-box">
                <Phone size={20} />
              </div>
              <div className="contact-text">
                <h3>Call Us</h3>
                <p>+91 99999 99999</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-box">
                <Mail size={20} />
              </div>
              <div className="contact-text">
                <h3>Email Us</h3>
                <p>info@steadgeo.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon-box">
                <MapPin size={20} />
              </div>
              <div className="contact-text">
                <h3>Visit Us</h3>
                <p>Industrial Area, Phase II, Bengaluru, India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit} className="modern-form">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 00000 00000"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Your Message</label>
              <textarea
                name="message"
                placeholder="How can we help you?"
                required
                rows="5"
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;