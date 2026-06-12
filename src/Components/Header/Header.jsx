import React, { useState } from "react";
import "./Header.css";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { TfiEmail } from "react-icons/tfi";
import { IoSearchSharp } from "react-icons/io5";

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaSkype,
  FaPinterestP,
} from "react-icons/fa";

const Header = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const handleDropdownEnter = (menu) => {
    setActiveDropdown(menu);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <div className="header-wrapper">
      <header className="header">
        {/* Top Bar */}
        <div className="top-bar">
          <div className="container top-bar-content">
            <div className="contact-info">
              <span>
                <CiLocationOn /> 420 Love Street 133/2 flx City
              </span>
              <span>
                <MdOutlinePhoneInTalk /> + (06) 017800628
              </span>
              <span>
                <TfiEmail /> info.contact@gmail.com
              </span>
            </div>
            <div className="auth-buttons">
              <button className="register-btn">Register</button>
              <button className="login-btn">Login</button>

              <div className="social-icons">
                <FaFacebookF />
                <FaTwitter />
                <FaInstagram />
                <FaSkype />
                <FaPinterestP />
              </div>
            </div>
          </div>
        </div>

        {/* Navbar */}
        <nav className="navbar">
          <div className="container nav-container">
            <div className="logo">
              <div className="logo">
                <img src="/src/assets/logo.png" alt="MINGRAND Logo" className="logo-img" />

</div>

            </div>

            <ul className={isMobile ? "nav-links mobile" : "nav-links"}>
              <li
                className="dropdown"
                onMouseEnter={() => handleDropdownEnter("home")}
                onMouseLeave={handleDropdownLeave}
              >
                <a href="#home">Home+</a>
                {activeDropdown === "home" && (
                  <ul className="dropdown-menu">
                    <li><a href="#home1" >Home Style 1</a></li>
                    <li><a href="#home2">Home Style 2</a></li>
                    <li><a href="#home3">Home Style 3</a></li>
                  </ul>
                )}
              </li>
              <li
                className="dropdown"
                onMouseEnter={() => handleDropdownEnter("property")}
                onMouseLeave={handleDropdownLeave}
              >
                <a href="#property">Property+</a>
                {activeDropdown === "property" && (
                  <ul className="dropdown-menu">
                    <li><a href="#property1">Property Grid</a></li>
                    <li><a href="#property2">Property List</a></li>
                    <li><a href="#property3">Property Single</a></li>
                  </ul>
                )}
              </li>
              <li
                className="dropdown"
                onMouseEnter={() => handleDropdownEnter("pages")}
                onMouseLeave={handleDropdownLeave}
              >
                <a href="#pages">Pages+</a>
                {activeDropdown === "pages" && (
                  <ul className="dropdown-menu">
                    <li><a href="#about">About Us</a></li>
                    <li><a href="#agents">Our Agents</a></li>
                    <li><a href="#faq">FAQ</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                  </ul>
                )}
              </li>
              <li
                className="dropdown"
                onMouseEnter={() => handleDropdownEnter("blog")}
                onMouseLeave={handleDropdownLeave}
              >
                <a href="#blog">Blog+</a>
                {activeDropdown === "blog" && (
                  <ul className="dropdown-menu">
                    <li><a href="#blog1">Blog Standard</a></li>
                    <li><a href="#blog2">Blog Grid</a></li>
                    <li><a href="#blog3">Blog Single</a></li>
                  </ul>
                )}
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          <div className="submit-wrapper">
  <IoSearchSharp className="search-icon" />
  <button className="submit-btn">SUBMIT PROPERTY</button>
</div>

            <button
              className="mobile-menu-btn"
              onClick={() => setIsMobile(!isMobile)}
            >
              ☰
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-overlay">
            <div className="container hero-content">
              <div className="hero-text">
                <h3>
                  Lorem ipsum dolor sit amet, consecteLorem ipsum dolor sit amet,
                </h3>
                <h1>
                  The Best Way To Find Your
                  <div className="perfect">Perfect Home</div>
                </h1>
                <div className="search-container">
                  <div className="search-fields">
                    <select className="search-field">
                      <option>Location </option>
                      <option>Location 1</option>
                      <option>Location 2</option>
                      <option>Location 3</option>
                    </select>
                    <select className="search-field">
                      <option>Property </option>
                      <option>Property 1</option>
                      <option>Property 2</option>
                      <option>Property 3</option>
                    </select>
                    <select className="search-field">
                      <option>Price </option>
                      <option>Price 1</option>
                      <option>Price 2</option>
                      <option>Price 3</option>
                    </select>
                    <button className="search-btn"><IoSearchSharp />
                     Search
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>
    </div>
  );
};

export default Header;