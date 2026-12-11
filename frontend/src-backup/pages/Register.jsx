import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function readableError(data) {
  if (!data) return "The server could not be reached. Check that Django is running and the API URL is correct.";
  if (typeof data === "string") return data;
  return Object.entries(data).map(([field, value]) => {
    const message = Array.isArray(value) ? value.join(" ") : typeof value === "object" ? JSON.stringify(value) : String(value);
    return `${field === "non_field_errors" ? "Details" : field}: ${message}`;
  }).join(" ");
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "", confirmPassword: "", role: "donor", phone: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function update(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Your passwords do not match. Please check and try again.");
      return;
    }
    if (form.password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }
    setBusy(true);
    try {
      const user = await register(form);
      navigate(user.role === "beneficiary" ? "/beneficiary" : user.role === "admin" ? "/admin" : "/dashboard", { replace: true });
    } catch (err) {
      setError(readableError(err.response?.data));
    } finally {
      setBusy(false);
    }
  }

  return <div className="auth-shell">
    <div className="auth-aside auth-photo register-photo">
      <span className="auth-mark"><i className="bi bi-people-fill"/></span>
      <p className="eyebrow">BECOME PART OF THE CHANGE</p>
      <h1>Open a door to a brighter learning journey.</h1>
      <p>Create your account to support learners or request educational assistance. Your details are saved securely in the EduBridge database.</p>
      <div className="auth-photo-caption"><i className="bi bi-heart-fill"/> A community built around opportunity.</div>
    </div>
    <form className="panel auth-card auth-modern" onSubmit={submit}>
      <p className="eyebrow">JOIN EDUBRIDGE</p><h1>Create your account</h1>
      <p className="muted">Choose how you would like to participate.</p>
      {error && <div className="alert error" role="alert">{error}</div>}
      <label>Account type<select name="role" value={form.role} onChange={update}><option value="donor">I want to donate</option><option value="beneficiary">I need support</option></select></label>
      <label>Username<input name="username" value={form.username} onChange={update} required minLength="3" autoComplete="username" placeholder="Choose a username"/></label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={update} required autoComplete="email" placeholder="you@example.com"/></label>
      <label>Phone number <span className="field-hint">(use a Kenyan number for M-Pesa)</span><input name="phone" type="tel" value={form.phone} onChange={update} placeholder="0712 345 678"/></label>
      <label>Password<input name="password" type="password" value={form.password} onChange={update} required minLength="8" autoComplete="new-password" placeholder="At least 8 characters"/></label>
      <label>Confirm password<input name="confirmPassword" type="password" value={form.confirmPassword} onChange={update} required autoComplete="new-password" placeholder="Enter your password again"/></label>
      <button className="btn full" disabled={busy}>{busy ? "Creating your account…" : "Create account and continue"} <i className="bi bi-arrow-right ms-2"/></button>
      <p className="muted center">Already registered? <Link to="/login">Sign in</Link></p>
    </form>
  </div>;
}
