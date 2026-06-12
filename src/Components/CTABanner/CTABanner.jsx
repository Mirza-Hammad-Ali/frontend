import React from "react";
import "./CTABanner.css";

const CTABanner = () => {
  return (
    <section className="cta-banner">
      <div className="container">
        <div className="cta-content">
          <div className="cta-text">
            <span className="cta-tag">Buy Or Sell</span>
            <h2 className="cta-title">Find Best Place For Leaving</h2>
            <p className="cta-description">
              Lorem ipsum dolor amet, consectetur Lorem ipsum dolor sit amet, consectetur adipisicing 
              sed do eiusmod tempor incididunt dolore magna consectetur Lorem ipsum dolor sit amet, 
              consectetur adipisicing elit.
            </p>
          </div>
          <button className="cta-button">Submit</button>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;