import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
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
export default function App(){return <><Navbar/><main className="app-main"><Routes>
<Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
<Route element={<ProtectedRoute role="donor"/>}><Route path="/dashboard" element={<Dashboard/>}/><Route path="/donations" element={<Donations/>}/><Route path="/donate" element={<DonationForm/>}/><Route path="/checkout" element={<PaymentCheckout/>}/></Route>
<Route element={<ProtectedRoute role="beneficiary"/>}><Route path="/beneficiary" element={<BeneficiaryDashboard/>}/></Route>
<Route element={<ProtectedRoute adminOnly/>}><Route path="/admin" element={<AdminDashboard/>}/></Route>
<Route path="*" element={<section className="container py-5"><h1>Page not found</h1></section>}/></Routes></main><footer className="footer">EduBridge · Connecting generosity with learning opportunities</footer></>}
