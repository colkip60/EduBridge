import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-about">
          <Link to="/" className="footer-brand">
            <span className="footer-logo"><i className="bi bi-book-half" /></span>
            <span>Edu<span>Bridge</span><small>Connecting learners to opportunity</small></span>
          </Link>
          <p>We connect people who want to make a difference with learners who need a helping hand. Together, we can make education more accessible.</p>
          <div className="footer-socials" aria-label="Social media">
            <a href="https://www.facebook.com/" aria-label="Facebook"><i className="bi bi-facebook" /></a>
            <a href="https://www.instagram.com/" aria-label="Instagram"><i className="bi bi-instagram" /></a>
            <a href="https://www.linkedin.com/" aria-label="LinkedIn"><i className="bi bi-linkedin" /></a>
          </div>
        </div>
        <div className="footer-column">
          <h3>EXPLORE</h3>
          <Link to="/">Home</Link>
          <Link to="/about">Our mission</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Create account</Link>
        </div>
        <div className="footer-column">
          <h3>GET IN TOUCH</h3>
          <p><i className="bi bi-geo-alt-fill" /> Kenya</p>
          <p><i className="bi bi-envelope-fill" /> Contact us through our contact page</p>
          <p><i className="bi bi-mortarboard-fill" /> Supporting learning opportunities</p>
          <Link to="/contact" className="footer-contact-link">Send us a message <i className="bi bi-arrow-up-right" /></Link>
        </div>
        <div className="footer-give">
          <h3>MAKE A DIFFERENCE</h3>
          <p>Your support can help learners access the tools and opportunities they need to keep learning.</p>
          <Link to="/register" className="footer-donate"><i className="bi bi-heart-fill" /> Become a donor</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} EduBridge. All rights reserved.</span>
        <span>Built to connect generosity with opportunity.</span>
      </div>
    </footer>
  );
}
