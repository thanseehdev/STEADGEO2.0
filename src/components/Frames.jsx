import React, { useState } from "react";
import "../style/Frames.css";

const frames = [
  { id: 1, img: "/frames/A.JPG", title: "Project Alpha" },
  { id: 2, img: "/frames/B.JPG", title: "Project Beta" },
  { id: 3, img: "/frames/C.JPG", title: "Project Gamma" },
  { id: 4, img: "/frames/D.JPG", title: "Project Delta" },
  { id: 5, img: "/frames/E.JPG", title: "Project Epsilon" },
  { id: 6, img: "/frames/F.JPG", title: "Project Zeta" },
  { id: 7, img: "/frames/G.JPG", title: "Project Eta" },
  { id: 8, img: "/frames/H.JPG", title: "Project Theta" },
  { id: 9, img: "/frames/I.JPG", title: "Project Iota" },
  { id: 10, img: "/frames/J.JPG", title: "Project Kappa" }
];

export default function Frames() {
  const [visible, setVisible] = useState(8);

  const showMoreFrames = () => {
    setVisible((prev) => prev + 4);
  };

  return (
    <section className="frames section-padding" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Gallery</span>
          <h2 className="section-title">Our Work in Action</h2>
          <p className="section-desc">
            A visual showcase of our engineering projects, machinery maintenance, and industrial solutions.
          </p>
        </div>

        <div className="frames-grid">
          {frames.slice(0, visible).map((frame) => (
            <div className="frame-card" key={frame.id}>
              <div className="frame-image-wrapper">
                <img src={frame.img} alt={frame.title} />
                <div className="frame-overlay">
                  <h3>{frame.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visible < frames.length && (
          <div className="see-more-container">
            <button className="btn btn-outline" onClick={showMoreFrames}>
              View More Projects
            </button>
          </div>
        )}
      </div>
    </section>
  );
}