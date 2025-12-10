import React from "react";
import "../App.css";
import { FaFacebookF, FaTwitter, FaRss, FaGooglePlusG, FaFlickr } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <h2>HOSLINK</h2>
          <p>Smart Hospital Portal</p>
        </div>
        <div className="footer-links">
          <div>
            <a href="#">Weebly Themes</a>
            <a href="#">Pre-Sale FAQs</a>
            <a href="#">Submit a Ticket</a>
          </div>
          <div>
            <a href="#">Services</a>
            <a href="#">Theme Tweak</a>
          </div>
          <div>
            <a href="#">Showcase</a>
            <a href="#">WidgetKit</a>
            <a href="#">Support</a>
          </div>
          <div>
            <a href="#">alzahra</a>
            <a href="#">bayan</a>
            <a href="#">samar</a>
            <a href="#">yaqeen</a>
          </div>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <div className="social-icons">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaRss /></a>
          <a href="#"><FaGooglePlusG /></a>
          <a href="#"><FaFlickr /></a>
        </div>
        <p>© {new Date().getFullYear()} HOSLINK. All rights reserved.</p> 
      </div>
    </footer>
  );
}

export default Footer; 