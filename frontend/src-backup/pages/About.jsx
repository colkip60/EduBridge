
import React from "react";

export default function About() {
  return (
    <section className="container information-page">
      <p className="eyebrow">WHO WE ARE</p>
      <h1>About Us</h1>

      <p>
        Our project is a menstrual hygiene donation management
        platform designed to connect donors with initiatives
        supporting school-going girls.
      </p>

      <h2>The Problem</h2>
      <p>
        Some girls face challenges accessing sanitary pads and
        other menstrual hygiene essentials. This can affect their
        comfort, confidence and participation in school.
      </p>

      <h2>Our Solution</h2>
      <p>
        We provide a digital platform where donors can register,
        submit donations and track the status of their
        contributions. Administrators can manage donations and
        update their progress.
      </p>

      <h2>Our Objectives</h2>
      <ul>
        <li>Encourage donations of menstrual hygiene products.</li>
        <li>Improve accountability in donation management.</li>
        <li>Track donated supplies from submission to distribution.</li>
        <li>Support menstrual hygiene awareness and education.</li>
      </ul>
    </section>
  );
}
