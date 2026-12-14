
import React, { useEffect, useState } from "react";
import api from "../services/api";

const STATUSES = [
  "Pending",
  "Approved",
  "Received",
  "Distributed",
  "Rejected"
];

export default function AdminDashboard() {
  const [donations, setDonations] = useState([]);
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const [busyId, setBusyId] = useState(null);

  // Load donations and dashboard statistics
  async function load() {
    try {
      const [list, stats] = await Promise.all([
        api.get("/donations/"),
        api.get("/dashboard/summary/")
      ]);

      setDonations(list.data);
      setSummary(stats.data);
      setError("");

    } catch {
      setError(
        "Could not load administrator data. Confirm that this account has administrator permissions."
      );
    }
  }

  useEffect(() => {
    load();
  }, []);

  // Update donation status
  async function updateStatus(id, status) {
    setBusyId(id);
    setError("");

    try {
      await api.patch(`/donations/${id}/status/`, { status });
      await load();

    } catch {
      setError(
        "Status update failed. Please check your administrator permissions."
      );

    } finally {
      setBusyId(null);
    }
  }

  return (
    <section className="container">

      {/* Page Heading */}
      <div className="page-heading">
        <p className="eyebrow">ADMINISTRATION</p>
        <h1>Donation management</h1>
        <p className="muted">
          Review donation submissions and update their progress.
        </p>
      </div>

      {error && (
        <div className="alert error">
          {error}
        </div>
      )}

      {/* Dashboard Statistics */}
      <div className="stats-grid">
        {summary &&
          [
            ["Total", summary.total],
            ["Pending", summary.pending],
            ["Approved", summary.approved],
            ["Received", summary.received],
            ["Distributed", summary.distributed]
          ].map(([label, value]) => (
            <article className="panel stat-card" key={label}>
              <p>{label}</p>
              <strong>{value}</strong>
            </article>
          ))}
      </div>

      {/* Donations Table */}
      <div className="panel table-panel">
        <h2>All donations</h2>

        {donations.length === 0 ? (
          <p className="empty">
            No donation records found.
          </p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Item</th>
                  <th>Qty</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Update status</th>
                </tr>
              </thead>

              <tbody>
                {donations.map((d) => (
                  <tr key={d.id}>
                    <td>{d.donor_name}</td>

                    <td>
                      {d.item_name}
                      <small>{d.description}</small>
                    </td>

                    <td>{d.quantity}</td>

                    <td>
                      {new Date(d.created_at).toLocaleDateString()}
                    </td>

                    <td>
                      <span
                        className={`status status-${d.status.toLowerCase()}`}
                      >
                        {d.status}
                      </span>
                    </td>

                    <td>
                      <select
                        value={d.status}
                        disabled={busyId === d.id}
                        onChange={(e) =>
                          updateStatus(d.id, e.target.value)
                        }
                        aria-label={`Update status for ${d.item_name}`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </section>
  );
}
