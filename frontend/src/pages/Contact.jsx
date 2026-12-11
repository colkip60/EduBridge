import React from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <div className="information-page reference-information">
      <section className="contact-hero">
        <p className="eyebrow">WE ARE HERE TO HELP</p>
        <h1>We would love to hear from you.</h1>
        <p>Have a question about making a donation, requesting assistance or using EduBridge? Review the guidance below and reach out through your project or organisation's verified contact channel.</p>
      </section>

      <section className="contact-layout">
        <div className="contact-details">
          <h2>How can we help?</h2>
          <article><span><i className="bi bi-heart-handshake" /></span><div><h3>Donation enquiries</h3><p>For questions about creating a donation, M-Pesa checkout or checking the status of a contribution, sign in and review your donor dashboard and donation history.</p></div></article>
          <article><span><i className="bi bi-person-check" /></span><div><h3>Beneficiary support</h3><p>If you have submitted a request for assistance, sign in to your beneficiary account to review its current status and the information associated with your application.</p></div></article>
          <article><span><i className="bi bi-building" /></span><div><h3>Partnerships and administration</h3><p>For partnership, institutional or administrative enquiries, use the official contact details published by the EduBridge project team or your institution.</p></div></article>
          <article><span><i className="bi bi-shield-lock" /></span><div><h3>Privacy and account safety</h3><p>Do not share your password, M-Pesa PIN or one-time verification codes with anyone. Only enter payment details in the official payment flow.</p></div></article>
        </div>
        <aside className="contact-help-card">
          <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85" alt="Students learning together" loading="lazy" />
          <h2>Take the next step</h2>
          <p>Whether you want to contribute or request support, your EduBridge account is the starting point for using the platform.</p>
          <Link to="/register" className="btn reference-green-btn">Create an account</Link>
          <p className="contact-signin">Already registered? <Link to="/login">Sign in here</Link>.</p>
        </aside>
      </section>
    </div>
  );
}
