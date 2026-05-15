import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      {/* TOP CTA */}

      <div className="footer-cta">
        <div className="cta-left">
          <h2>SECURE YOUR DREAM PLOT TODAY!</h2>

          <p>
            Limited Plots Available - Don’t Miss This Opportunity
          </p>
        </div>

        <button className="cta-btn">
          BOOK SITE VISIT NOW
          <span>➜</span>
        </button>
      </div>

      {/* MAIN FOOTER */}

      <div className="footer-main">
        {/* LOGO */}

        <div className="footer-column brand-column">
          <div className="logo">
            <span className="gold">A</span>
            <div>
              <h3>ADITYARAM</h3>
              <p>PROPERTIES</p>
            </div>
          </div>

          <p className="brand-text">
            Creating premium communities that offer quality living and
            strong investment value.
          </p>

          <div className="social-icons">
            <span>◉</span>
            <span>◉</span>
            <span>◉</span>
            <span>◉</span>
            <span>◉</span>
          </div>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-column">
          <h4>Quick Links</h4>

          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Aura</li>
            <li>Amenities</li>
            <li>Location</li>
            <li>Gallery</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* PROJECTS */}

        <div className="footer-column">
          <h4>Our Projects</h4>

          <ul>
            <li>Aura</li>
            <li>Adityaram Avenue</li>
            <li>Adityaram Gardens</li>
            <li>Adityaram Enclave</li>
          </ul>
        </div>

        {/* LEGAL */}

        <div className="footer-column">
          <h4>Legal</h4>

          <ul>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>RERA Details</li>
          </ul>
        </div>

        {/* CONTACT */}

        <div className="footer-column">
          <h4>Contact Us</h4>

          <ul className="contact-list">
            <li>📞 +91 XXXXXXXXXX</li>
            <li>✉ info@adityaramproperties.com</li>
            <li>
              📍 50, East Coast Road, Adityaram Nagar, Panaiyur, Chennai - 600119.
            </li>
          </ul>
        </div>
      </div>

      {/* BOTTOM BAR */}

      <div className="footer-bottom">
        <p>
          © 2024 Adityaram Properties. All Rights Reserved.
        </p>

        <p>
          Crafted with ❤ by Adityaram Global
        </p>

        <div className="scroll-top">
          ↑
        </div>
      </div>
    </footer>
  );
}