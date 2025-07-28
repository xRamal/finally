
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-columns">
          <div className="footer-col">
            <h4>Top Products</h4>
            <ul>
              <li>Managed Website</li>
              <li>Manage Reputation</li>
              <li>Power Tools</li>
              <li>Marketing Service</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li>Jobs</li>
              <li>Brand Assets</li>
              <li>Investor Relations</li>
              <li>Terms of Service</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Features</h4>
            <ul>
              <li>Jobs</li>
              <li>Brand Assets</li>
              <li>Investor Relations</li>
              <li>Terms of Service</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <ul>
              <li>Guides</li>
              <li>Research</li>
              <li>Experts</li>
              <li>Agencies</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Newsletter</h4>
            <p>You can trust us. we only send promo offers.</p>
            <input type="email" placeholder="Your Email Address" />
            <button>Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>©2025 All rights reserved | This template is made with 💙 by Colorlib</p>
          <div className="social-icons">
            <i className="fa fa-facebook"></i>
            <i className="fa fa-twitter"></i>
            <i className="fa fa-dribbble"></i>
            <i className="fa fa-behance"></i>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;