import React, { useState } from "react";
import "./VideoSection.css";
import { FaPlay } from "react-icons/fa";

const VideoSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="video-section">
      <div className="container">
        <div className="video-content">
          <span className="video-tag">Watch Our Story</span>
          <h2 className="video-title">The Mordan House Video</h2>
          <p className="video-text">
            Lorem ipsum dolor met, consectetur adipisicing elit Lorem ipsum dolor sit amet, consectetur
            adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua eiusmod
            tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div 
            className={`play-button ${isHovered ? 'hover' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <FaPlay />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;