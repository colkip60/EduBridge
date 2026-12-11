import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function PaymentCheckout() {
  const [amount, setAmount] = useState("500");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const response = await api.post("/payments/", { amount, phone });
      setMessage(response.data.message || "M-Pesa request sent. Check your phone.");
    } catch (err) {
      const data = err.response?.data;
      const detail = data && typeof data === "object"
        ? Object.entries(data).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(" ") : value}`).join(" ")
        : "Could not start the M-Pesa request.";
      setError(detail);
    } finally { setBusy(false); }
  }

  return <section className="container checkout-page">
    <div className="page-heading"><p className="eyebrow">GIVE WITH PURPOSE</p><h1>Donate with M-Pesa</h1><p className="muted">Enter your contribution and Kenyan M-Pesa number. A payment prompt will be sent to your phone.</p></div>
    <div className="checkout-grid">
      <form className="panel checkout-card" onSubmit={submit}>
        <div className="mpesa-heading"><span className="mpesa-logo"><i className="bi bi-phone-fill"/></span><div><h2>M-Pesa STK Push</h2><p className="muted">Powered by Safaricom Daraja</p></div></div>
        <p className="muted">Choose an amount or enter your own.</p>
        <div className="amount-options">{["100","250","500","1000","2500"].map(v=><button type="button" key={v} className={amount===v?"amount-chip selected":"amount-chip"} onClick={()=>setAmount(v)}>KES {Number(v).toLocaleString()}</button>)}</div>
        <label>Donation amount (KES)<input type="number" min="1" max="100000" step="1" value={amount} onChange={e=>setAmount(e.target.value)} required/></label>
        <label>M-Pesa phone number<input type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="0712345678 or 254712345678" required/></label>
        {error && <div className="alert error" role="alert">{error}</div>}
        {message && <div className="alert success" role="status">{message}<br/><small>Keep this page open while you complete the prompt. The donation record will update when the backend receives the provider callback.</small></div>}
        <button className="btn full mpesa-submit" disabled={busy || !amount || Number(amount)<1 || !phone.trim()}>{busy?"Sending M-Pesa prompt…":"Pay with M-Pesa"} <i className="bi bi-arrow-right ms-2"/></button>
        <p className="secure-note"><i className="bi bi-shield-lock-fill"/> Never share your M-Pesa PIN with anyone. Enter it only on your phone's official prompt.</p>
        <button className="btn btn-outline full" type="button" onClick={()=>navigate("/donations")}>View my donation records</button>
      </form>
      <aside className="checkout-aside"><img className="checkout-photo" src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=85" alt="Books and learning materials"/><p className="eyebrow">YOUR IMPACT MATTERS</p><h2>Every learner deserves a fair chance.</h2><p>Your contribution helps connect learners with the resources they need to continue learning.</p><div className="trust-line"><i className="bi bi-check-circle-fill"/> M-Pesa only</div><div className="trust-line"><i className="bi bi-check-circle-fill"/> Payment status comes from the provider callback</div><div className="trust-line"><i className="bi bi-check-circle-fill"/> Donation records are linked to your account</div></aside>
    </div>
  </section>;
}
