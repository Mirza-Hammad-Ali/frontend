import React from "react";
import "./Partners.css";

const Partners = () => {
  const partners = ["BIRD TECH", "CHAINFORCE", "CANADIAN WINNER", "NEXT3N", "BIRD TECH"];

  return (
    <section className="partners">
      <div className="container">
        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div className="partner-logo" key={index}>
              <span className="partner-dot"></span>
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;