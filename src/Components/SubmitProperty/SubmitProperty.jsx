import React from "react";
import "./SubmitProperty.css";

const SubmitProperty = () => {
  return (
    <section className="submit-property">
      <div className="container">
        <div className="submit-content">
          <span className="submit-tag">Buy Or Sell</span>
          <h2 className="submit-title">Submit Property</h2>
          <p className="submit-text">
            consecte Lorem ipsum dolor sit amet, Lorem ipsum dolor amet, consecte Lorem ipsum dolor sit 
            adipiscing amet, consectetur sed do eiusmod tempor incididunt dolore magna consectetur 
            adipiscing ipsum dolor sit amet, consectetur elit.
          </p>
          <div className="submit-buttons">
            <button className="btn-submit">Submit</button>
            <button className="btn-buy">Buy Now</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SubmitProperty;