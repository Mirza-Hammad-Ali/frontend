import React, { useState } from "react";
import "./Testimonials.css";
import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  const testimonials = [
    {
      name: "Sarif Jaya Miprut",
      text: "consecte Lorem ipsum dolor sit amet, Lorem ipsum dolor amet, consecte Lorem ipsum dolor sit adipisicing amet, consectetur sed do eiusmod tempor incididunt dolore magna consequern adipiscing ipsum dolor sit amet, consectetur elit."
    },
    {
      name: "John Doe",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    },
    {
      name: "Jane Smith",
      text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What Client Say</span>
          <h2 className="section-title">Our Testimonials</h2>
          <p className="section-subtitle">Lorem ipsum dolor amet, consectetur adipisicing elit Lorem ipsum dolor sit amet.</p>
        </div>
        
        <div className="testimonial-card">
          <div className="testimonial-content">
            <p className="testimonial-text">"{testimonials[activeIndex].text}"</p>
            <h3 className="testimonial-name">{testimonials[activeIndex].name}</h3>
            <div className="testimonial-stars">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </div>
        </div>
        
        <div className="testimonial-dots">
          {testimonials.map((_, index) => (
            <span 
              key={index}
              className={`dot ${activeIndex === index ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;