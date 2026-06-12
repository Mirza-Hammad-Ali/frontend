import React, { useState } from "react";
import "./properties.css";
import PropertyCard from "../propertycard";
import { PROPERTIES, RENT_PROPS, SELL_PROPS } from "../../data";

const Properties = () => {
  const [activeTab, setActiveTab] = useState("featured");

  const getProperties = () => {
    switch(activeTab) {
      case "rent": return RENT_PROPS.slice(0, 6);
      case "sell": return SELL_PROPS.slice(0, 6);
      default: return PROPERTIES;
    }
  };

  return (
    <section className="properties-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Featured Properties</span>
          <h2 className="section-title">Best House For You</h2>
          <p className="section-subtitle">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <div className="property-tabs">
          <button 
            className={`tab-btn ${activeTab === 'featured' ? 'active' : ''}`}
            onClick={() => setActiveTab('featured')}
          >
            Featured
          </button>
          <button 
            className={`tab-btn ${activeTab === 'rent' ? 'active' : ''}`}
            onClick={() => setActiveTab('rent')}
          >
            For Rent
          </button>
          <button 
            className={`tab-btn ${activeTab === 'sell' ? 'active' : ''}`}
            onClick={() => setActiveTab('sell')}
          >
            For Sell
          </button>
        </div>

        <div className="properties-grid">
          {getProperties().map(property => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;