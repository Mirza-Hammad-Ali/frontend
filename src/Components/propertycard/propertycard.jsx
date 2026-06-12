import React, { useState } from "react";
import "./propertycard.css";
import { FaBed, FaBath, FaArrowsAlt } from "react-icons/fa";

const PropertyCard = ({ property }) => {
  const [hover, setHover] = useState(false);

  return (
    <div 
      className={`property-card ${hover ? 'hover' : ''}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="property-image">
        <img src={property.img} alt={property.name} />
        <span className="property-badge" style={{ background: property.badgeColor }}>
          {property.badge}
        </span>
      </div>
      <div className="property-body">
        <div className="property-price">
          {property.price} <span className="property-unit">{property.unit}</span>
        </div>
        <h3 className="property-name">{property.name}</h3>
        <div className="property-meta">
          <span><FaBed /> {property.beds} Beds</span>
          <span><FaBath /> {property.baths} Baths</span>
          <span><FaArrowsAlt /> {property.sqft} sqft</span>
        </div>
      </div>
      <div className="property-agent">
        <img src={property.agent.avatar} alt={property.agent.name} />
        <div>
          <div className="agent-name">{property.agent.name}</div>
          <div className="agent-role">{property.agent.role}</div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;