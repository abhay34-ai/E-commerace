import React from "react";
import logo from "../assets/logo.png";
import "./Footer.css";

function Footer() {
  return (
    <div className="footer-container">
      <div className="footer-main">
        {/* Logo & Description */}
        <div className="footer-section footer-about">
          <div className="footer-logo">
            <img src={logo} alt="OneCart Logo" className="footer-logo-img" />
            <p className="footer-brand">OneCart</p>
          </div>
          <p className="footer-desc desktop-only">
            OneCart is your all-in-one online shopping destination, offering
            top-quality products, unbeatable deals, and fast delivery—all backed
            by trusted service designed to make your life easier every day.
          </p>
          <p className="footer-desc mobile-only">
            Fast. Easy. Reliable. OneCart Shopping
          </p>
        </div>

        {/* Company Links */}
        <div className="footer-section footer-links">
          <p className="footer-title">COMPANY</p>
          <ul>
            <li className="desktop-only">Home</li>
            <li>About us</li>
            <li className="desktop-only">Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section footer-contact">
          <p className="footer-title">GET IN TOUCH</p>
          <ul>
            <li>+91-9876543210</li>
            <li>contact@onecart.com</li>
            <li className="desktop-only">+1-123-456-7890</li>
            <li className="desktop-only">admin@onecart.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        Copyright 2025 @onecart.com - All Rights Reserved
      </div>
    </div>
  );
}

export default Footer;
