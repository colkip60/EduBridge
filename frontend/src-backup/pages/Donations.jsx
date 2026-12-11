import React from "react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../services/api";

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [error, setError] = useState("");
  const location = useLocation();

  useEffect(() => {
    api.get("/donations/").then(r => setDonations(r.data)).catch(() => setError("Could not load donations."));
  }, []);

  return (
    <section className="container">
      <div className="page-heading split">
        <div><p className="eyebrow">YOUR CONTRIBUTIONS</p><h1>My donations</h1><p className="muted">Track the status of your submitted supplies.</p></div>
        <Link className="btn" to="/donate">+ New donation</Link>
      </div>
      {location.state?.message && <div className="alert success">{location.state.message}</div>}
      {error && <div className="alert error">{error}</div>}
      <div className="panel table-panel">
        {donations.length === 0 && !error ? <p className="empty">No donations have been submitted yet.</p> : (
          <div className="table-scroll"><table><thead><tr><th>Item</th><th>Quantity</th><th>Date submitted</th><th>Status</th></tr></thead>
            <tbody>{donations.map(d => <tr key={d.id}><td><strong>{d.item_name}</strong><small>{d.description}</small></td><td>{d.quantity}</td><td>{new Date(d.created_at).toLocaleDateString()}</td><td><span className={`status status-${d.status.toLowerCase()}`}>{d.status}</span></td></tr>)}</tbody>
          </table></div>
        )}
      </div>
    </section>
  );
}
