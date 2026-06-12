import React from "react";
import "./Features.css";
import { FaHome, FaBuilding, FaTree } from "react-icons/fa";

const Features = () => {
  const features = [
    { icon: <FaHome />, title: "Sell Property", text: "Lorem ipsum dolor sit consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore." },
    { icon: <FaBuilding />, title: "Daily Apartment", text: "Lorem ipsum dolor sit consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore." },
    { icon: <FaTree />, title: "Family House", text: "Lorem ipsum dolor sit consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore." }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-text">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;