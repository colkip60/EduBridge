import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="information-page reference-information">
      <section className="information-hero">
        <p className="eyebrow">WHO WE ARE</p>
        <h1>About EduBridge</h1>
        <p>Connecting generosity with learning opportunities and helping communities organise support for learners.</p>
      </section>

      <section className="information-content">
        <div>
          <h2>Our story</h2>
          <p>EduBridge is a web-based donation and resource management platform created to connect donors, well-wishers and beneficiaries through an accessible digital system. It provides a shared space where people can offer support and people who need assistance can submit requests.</p>
          <p>The platform focuses on making donation activities easier to manage. Donors can create accounts, submit contributions and review donation records. Beneficiaries can register, submit applications and follow their application status. Administrators can oversee platform activity and update records.</p>
        </div>
        <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85" alt="Teacher and learners in a classroom" loading="lazy" />
      </section>

      <section className="information-cards">
        <article><span className="role-icon"><i className="bi bi-bullseye" /></span><h2>Our mission</h2><p>To connect people willing to help with learners and communities seeking educational support, using a platform that makes contributions easier to submit and track.</p></article>
        <article><span className="role-icon"><i className="bi bi-eye" /></span><h2>Our vision</h2><p>A supportive learning environment where access to essential resources is strengthened through generosity, collaboration and responsible resource management.</p></article>
        <article><span className="role-icon"><i className="bi bi-heart" /></span><h2>Our values</h2><p>Compassion, dignity, transparency, accountability, inclusion and a shared commitment to improving learning opportunities.</p></article>
      </section>

      <section className="information-content reverse-info">
        <img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=85" alt="Books and learning resources" loading="lazy" />
        <div>
          <h2>What the platform offers</h2>
          <ul className="feature-list">
            <li><i className="bi bi-check-circle-fill" /> Account registration and secure sign-in.</li>
            <li><i className="bi bi-check-circle-fill" /> Donor contribution submission and donation history.</li>
            <li><i className="bi bi-check-circle-fill" /> Beneficiary applications and status tracking.</li>
            <li><i className="bi bi-check-circle-fill" /> Administrative tools for reviewing and managing records.</li>
            <li><i className="bi bi-check-circle-fill" /> M-Pesa payment workflow for supported donations.</li>
          </ul>
          <Link to="/register" className="btn reference-green-btn">Become part of EduBridge</Link>
        </div>
      </section>
    </div>
  );
}
