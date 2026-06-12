import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { TfiEmail } from "react-icons/tfi";

const Footer = () => {
  const newsFeed = ["By Admin", "By Admin", "By Admin", "By Admin", "By Admin", "By Admin"];
  const houseTags = ["CREATIVE", "DEVELOPMENT", "BEACH", "VILLA", "CLEAN", "SEO", "APPARTMENT"];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <h2 className="footer-logo">MINGRAND</h2>
            <p className="footer-description">
              Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, consectetur et adipisicing 
              eiusmod tempor incididunt labore
            </p>
            <div className="footer-contact">
              <p><CiLocationOn /> 420 Love Street 133/2 Mirpur City, Dhaka</p>
              <p><MdOutlinePhoneInTalk /> +(066) 19 5017 800 628</p>
              <p><TfiEmail /> info.contact@gmail.com</p>
            </div>
          </div>
          
          <div className="footer-news">
            <h3>News Feed</h3>
            <ul>
              {newsFeed.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
          
          <div className="footer-newsletter">
            <h3>Newsletter</h3>
            <p>Lorem ipsum dolor sit amet,</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your Mail" />
              <button>Subscribe</button>
            </div>
            
            <div className="footer-tags">
              <h3>House Tags</h3>
              <div className="tags-cloud">
                {houseTags.map((tag, index) => (
                  <span key={index}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>©2021, Copy Right By Solverwp. All Rights Reserved</p>
          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;