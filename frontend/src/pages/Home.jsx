
import React from "react";
import { Link } from "react-router-dom";

// Home page image gallery
const gallery = [
  {
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
    alt: "Teacher supporting learners in a classroom",
    title: "Learning deserves support",
    text: "Help make learning resources and opportunities more accessible."
  },
  {
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85",
    alt: "Books and learning materials",
    title: "Resources open doors",
    text: "Contributions can help provide essential learning materials."
  },
  {
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=85",
    alt: "Students learning together",
    title: "Stronger together",
    text: "A supportive community can help learners move forward."
  },
  {
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=85",
    alt: "Students participating in a lesson",
    title: "Every learner matters",
    text: "Connect people who want to give with people seeking support."
  }
];

export default function Home() {
  return (
    <div className="landing">

      {/* Hero Section */}
      <section className="reference-hero">

        <img
          className="reference-hero-image"
          src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=2000&q=90"
          alt="Learners taking part in a classroom lesson"
        />

        <div className="reference-hero-overlay" />

        <div className="reference-hero-content">

          <span className="hero-pill">
            <i className="bi bi-stars" />
            EDUCATION OPENS EVERY DOOR
          </span>

          <h1>
            A helping hand can
            <br />
            change a learning journey.
          </h1>

          <p>
            EduBridge connects donors and people seeking educational
            support through a simple, transparent donation platform.
            Together, we can help more learners access the resources
            they need.
          </p>

          <div className="hero-actions">

            <Link to="/register" className="btn hero-cta">
              Donate and make a difference
              <i className="bi bi-arrow-up-right" />
            </Link>

            <Link to="/about" className="reference-hero-link">
              Discover our mission
              <i className="bi bi-arrow-right" />
            </Link>

          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section
        className="reference-impact"
        aria-label="How EduBridge helps"
      >

        <div>
          <strong>
            <i className="bi bi-people-fill" />
          </strong>
          <span>
            Connect donors
            <br />
            and beneficiaries
          </span>
        </div>

        <div>
          <strong>
            <i className="bi bi-book-half" />
          </strong>
          <span>
            Support learning
            <br />
            and education
          </span>
        </div>

        <div>
          <strong>
            <i className="bi bi-shield-check" />
          </strong>
          <span>
            Manage contributions
            <br />
            transparently
          </span>
        </div>

        <div>
          <strong>
            <i className="bi bi-heart-fill" />
          </strong>
          <span>
            Build opportunity
            <br />
            through community
          </span>
        </div>

      </section>

      {/* About EduBridge */}
      <section className="landing-section reference-intro">

        <div className="section-intro">

          <span className="eyebrow">
            ABOUT EDUBRIDGE
          </span>

          <h2>
            Bringing support closer to learners.
          </h2>

          <p>
            EduBridge is designed to make it easier for donors to
            contribute and for beneficiaries to request assistance.
            The platform helps organise donation information and
            makes the progress of contributions easier to follow.
          </p>

        </div>

        {/* User Role Cards */}
        <div className="role-cards">

          <article className="role-card donor-card">

            <span className="role-icon">
              <i className="bi bi-heart-fill" />
            </span>

            <span className="eyebrow">
              FOR DONORS
            </span>

            <h3>
              Make learning possible.
            </h3>

            <p>
              Create an account, make a contribution using the
              available M-Pesa payment process, and follow your
              donation records.
            </p>

            <Link to="/register">
              Become a donor
              <i className="bi bi-arrow-up-right" />
            </Link>

          </article>

          <article className="role-card beneficiary-card">

            <span className="role-icon">
              <i className="bi bi-backpack-fill" />
            </span>

            <span className="eyebrow">
              FOR BENEFICIARIES
            </span>

            <h3>
              Find a pathway to support.
            </h3>

            <p>
              Register as a beneficiary, submit your request for
              assistance and follow its status through your account.
            </p>

            <Link to="/register">
              Request support
              <i className="bi bi-arrow-up-right" />
            </Link>

          </article>

        </div>
      </section>

      {/* Photo Gallery */}
      <section className="landing-section photo-gallery-section">

        <div className="section-intro">

          <span className="eyebrow">
            THE DIFFERENCE SUPPORT CAN MAKE
          </span>

          <h2>
            Every opportunity starts somewhere.
          </h2>

          <p>
            Education grows when learners, families, donors and
            communities work together.
          </p>

        </div>

        <div className="edu-photo-grid">

          {gallery.map((item) => (
            <article
              className="edu-photo-card"
              key={item.title}
            >

              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
              />

              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>

            </article>
          ))}

        </div>
      </section>

      {/* Final Call to Action */}
      <section className="reference-cta">

        <div>

          <span className="eyebrow">
            TOGETHER, WE CAN DO MORE
          </span>

          <h2>
            Help create a brighter path to learning.
          </h2>

          <p>
            Join the EduBridge community and take your next step.
          </p>

        </div>

        <Link
          to="/register"
          className="btn reference-green-btn"
        >
          Join EduBridge
          <i className="bi bi-arrow-right" />
        </Link>

      </section>

    </div>
  );
}
