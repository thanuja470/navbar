import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left - Logo */}
      <div className="navbar-logo">
        <span className="logo-icon">ES</span>
      </div>

      {/* Center - Menu */}
      <ul className="navbar-menu">
        <li>Home</li>
        <li>Services</li>
        <li>Testimonials</li>
        <li>Contacts</li>
        <li>Blogs</li>
      </ul>

      {/* Right - Button */}
      <div className="navbar-btn">
        <button>
          Book a call <span className="arrow">↗</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
