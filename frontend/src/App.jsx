import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Donations from "./pages/Donations";
import DonationForm from "./pages/DonationForm";
import PaymentCheckout from "./pages/PaymentCheckout";
import BeneficiaryDashboard from "./pages/BeneficiaryDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function Footer() {
  return (
    <footer className="reference-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo"><span className="footer-logo-icon"><i className="bi bi-book-half" /></span>EduBridge</Link>
          <p>Connecting generosity with learning opportunities. A community platform for donors, beneficiaries and people working to support learners.</p>
        </div>
        <div><h3>Explore</h3><Link to="/">Home</Link><Link to="/about">About EduBridge</Link><Link to="/contact">Contact</Link></div>
        <div><h3>Get involved</h3><Link to="/register">Become a donor</Link><Link to="/register">Request support</Link><Link to="/login">Sign in</Link></div>
        <div><h3>Our commitment</h3><p>We aim to encourage responsible giving, clear donation records and respectful access to support.</p><span className="footer-secure"><i className="bi bi-shield-check" /> Account and payment safety matter.</span></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} EduBridge. All rights reserved.</span><span>Learn. Give. Grow.</span></div>
    </footer>
  );
}

export default function App(){return <><Navbar/><main className="app-main"><Routes>
<Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
<Route element={<ProtectedRoute role="donor"/>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/donations" element={<Donations/>}/><Route path="/donate" element={<DonationForm/>}/><Route path="/checkout" element={<PaymentCheckout/>}/></Route>
<Route element={<ProtectedRoute role="beneficiary"/>}><Route path="/beneficiary" element={<BeneficiaryDashboard/>}/></Route>
<Route element={<ProtectedRoute adminOnly/>}><Route path="/admin" element={<AdminDashboard/>}/></Route>
<Route path="*" element={<section className="container py-5"><h1>Page not found</h1></section>}/></Routes></main><Footer/></>}
