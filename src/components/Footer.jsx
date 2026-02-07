import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>XenHealth</h3>
            <p>India's Most Trusted Online Pharmacy & Healthcare Platform</p>
            <div className="social-links">
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaYoutube /></a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Partner with Us</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Our Services</h4>
            <ul>
              <li><a href="#">Order Medicine</a></li>
              <li><a href="#">Healthcare Products</a></li>
              <li><a href="#">Lab Tests</a></li>
              <li><a href="#">Doctor Consultation</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Featured Categories</h4>
            <ul>
              <li><a href="#">Diabetes</a></li>
              <li><a href="#">Healthcare Devices</a></li>
              <li><a href="#">Personal Care</a></li>
              <li><a href="#">Ayurveda Products</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Need Help?</h4>
            <ul>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Return Policy</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 XenHealth. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;