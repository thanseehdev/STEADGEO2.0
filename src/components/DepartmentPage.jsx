// import React, { useEffect, useState } from "react";
// import "../style/DepartmentPage.css";
// import welding from "../assets/welding.png";
// import manufacturing from "../assets/manufature.png";
// import  tyre from "../assets/tyrework.png";
// import paint from "../assets/paint.png";

// const departments = [
//   {
//     title: "Manufacturing Department",
//     description:
//       "Advanced manufacturing facility with precision machinery and skilled workforce ensuring top-quality production.",
//     image:
//       manufacturing,
//   },
//   {
//     title: "Spare Parts Department",
//     description:
//       "Well-stocked spare parts division ensuring fast availability and reliable support for all vehicle needs.",
//     image: paint,
      
//   },
//   {
//     title: "Welding & Fabrication",
//     description:
//       "High-precision welding and fabrication unit delivering durable and custom metal solutions.",
//     image:
//       welding,
//   },

//    {
//     title: "Tyre Work Department",
//     description:
//       "High-precision tyre work and tyre unit delivering durable and custom metal solutions.",
//     image:
//       tyre,
//   },
// ];

// export default function DepartmentPage() {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % departments.length);
//     }, 4000); // auto slide every 4s

//     return () => clearInterval(interval);
//   }, []);

//   const department = departments[index];

//   return (
//     <div className="department-page">
//       <div
//         className="carousel"
//         style={{ backgroundImage: `url(${department.image})` }}
//       >
//         <div className="overlay">
//           <h1>{department.title}</h1>
//           <p>{department.description}</p>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import "../style/DepartmentPage.css";

import welding from "../assets/welding.png";
import manufacturing from "../assets/manufature.png";
import tyre from "../assets/tyrework.png";
import paint from "../assets/paint.png";

const departments = [
  {
    title: "Manufacturing",
    description: "High-precision manufacturing facility equipped with modern CNC machinery and skilled engineering professionals.",
    image: manufacturing,
  },
  {
    title: "Spare Parts",
    description: "Extensive inventory of genuine OEM parts for major machinery brands ensuring minimal downtime.",
    image: paint,
  },
  {
    title: "Welding & Fabrication",
    description: "Specialized welding and custom metal fabrication services for heavy-duty structural and mechanical components.",
    image: welding,
  },
  {
    title: "Tyre Work",
    description: "Professional tyre maintenance, alignment, and specialized repairs for heavy vehicles and industrial equipment.",
    image: tyre,
  },
];

export default function DepartmentPage() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="departments section-padding" id="departments">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Our Departments</span>
          <h2 className="section-title">Specialized Operational Divisions</h2>
          <p className="section-desc">
            STEADGEO operates through dedicated departments, each focused on delivering excellence in their respective fields of engineering.
          </p>
        </div>

        <div className="dept-explorer">
          <div className="dept-nav">
            {departments.map((dept, index) => (
              <button
                key={index}
                className={`dept-nav-btn ${activeTab === index ? "active" : ""}`}
                onClick={() => setActiveTab(index)}
              >
                <span className="dept-nav-number">0{index + 1}</span>
                <span className="dept-nav-title">{dept.title}</span>
              </button>
            ))}
          </div>

          <div className="dept-display">
            <div className="dept-image-box">
              <img src={departments[activeTab].image} alt={departments[activeTab].title} />
              <div className="dept-info-overlay">
                <h3>{departments[activeTab].title}</h3>
                <p>{departments[activeTab].description}</p>
                <a href="#contact" className="btn btn-primary">Inquire About This Department</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
