import React from "react";
import "./Agents.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Agents = () => {
  const agents = [
    { name: "Sandra Mrikon", role: "Estate Agent", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
    { name: "Sarif Jaya Miprut", role: "Area Agent", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
    { name: "Jordan Smith", role: "Expert Agent", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" }
  ];

  return (
    <section className="agents">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Meet Our Agent</span>
          <h2 className="section-title">Our Best Agent</h2>
          <p className="section-subtitle">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.</p>
        </div>
        
        <div className="agents-grid">
          {agents.map((agent, index) => (
            <div className="agent-card" key={index}>
              <img src={agent.img} alt={agent.name} className="agent-image" />
              <h3 className="agent-name">{agent.name}</h3>
              <p className="agent-role">{agent.role}</p>
              <div className="agent-social">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaLinkedinIn /></a>
                <a href="#"><FaInstagram /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Agents;