
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout, loading } = useAuth();

  const cls = ({ isActive }) =>
    `edu-nav-link ${isActive ? "active" : ""}`;

  const homePath =
    user?.role === "beneficiary"
      ? "/beneficiary"
      : "/dashboard";

  return (
    <header className="edu-navbar">
      <div className="edu-navbar-container">

        {/* EduBridge Brand */}
        <Link to="/" className="edu-brand">
          <span className="edu-logo">
            <i className="bi bi-book-half" />
          </span>

          <span>
            Edu<span className="brand-highlight">Bridge</span>
            <small>Connecting learners to opportunity</small>
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="edu-nav-links">

          <NavLink to="/" end className={cls}>
            Home
          </NavLink>

          <NavLink to="/about" className={cls}>
            About Us
          </NavLink>

          <NavLink to="/contact" className={cls}>
            Contact
          </NavLink>

          {/* Logged-in User Navigation */}
          {!loading && user && (
            <>
              <NavLink to={homePath} className={cls}>
                Dashboard
              </NavLink>

              {/* Donor Navigation */}
              {user.role === "donor" && (
                <>
                  <NavLink to="/donations" className={cls}>
                    My donations
                  </NavLink>

                  <NavLink to="/checkout" className="nav-donate">
                    Donate now
                  </NavLink>
                </>
              )}

              {/* Admin Navigation */}
              {user.role === "admin" && (
                <NavLink to="/admin" className={cls}>
                  Admin
                </NavLink>
              )}

              <span className="edu-username">
                {user.username}
              </span>

              <button
                className="edu-logout"
                onClick={logout}
              >
                Log out
              </button>
            </>
          )}

          {/* Guest Navigation */}
          {!loading && !user && (
            <>
              <NavLink to="/login" className={cls}>
                Login
              </NavLink>

              <Link to="/register" className="edu-register">
                Join EduBridge
                <i className="bi bi-arrow-right" />
              </Link>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}

