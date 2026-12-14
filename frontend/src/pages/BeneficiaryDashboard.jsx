
import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function BeneficiaryDashboard() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    title: "",
    school: "",
    description: ""
  });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const r = await api.get("/applications/");
      setItems(r.data);
    } catch {
      setError("Could not load your applications.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");

    try {
      await api.post("/applications/", form);

      setForm({
        title: "",
        school: "",
        description: ""
      });

      setNotice("Your support application has been submitted.");
      load();
    } catch (err) {
      setError(
        err.response?.data
          ? JSON.stringify(err.response.data)
          : "Unable to submit application."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container">
      <div className="page-heading">
        <p className="eyebrow">BENEFICIARY SPACE</p>
        <h1>Your learning journey matters.</h1>
        <p className="muted">
          Apply for support and follow the progress of your requests.
        </p>
      </div>

      <div className="beneficiary-grid">
        <form className="panel form-panel" onSubmit={submit}>
          <h2>Request support</h2>
          <p className="muted">
            Describe the learning support you need.
          </p>

          {error && <div className="alert error">{error}</div>}
          {notice && <div className="alert success">{notice}</div>}

          <label>
            Application title
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              required
              maxLength="150"
              placeholder="e.g. Learning materials support"
            />
          </label>

          <label>
            School / institution
            <input
              value={form.school}
              onChange={(e) =>
                setForm({ ...form, school: e.target.value })
              }
            />
          </label>

          <label>
            Tell us what support you need
            <textarea
              rows="5"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />
          </label>

          <button className="btn" disabled={busy}>
            {busy ? "Submitting…" : "Submit application"}
          </button>
        </form>

        <div className="panel table-panel">
          <h2>Your applications</h2>

          {items.length === 0 ? (
            <p className="empty">No applications yet.</p>
          ) : (
            items.map((item) => (
              <article className="application-item" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  <small>
                    {item.school || "Institution not specified"} ·{" "}
                    {new Date(item.created_at).toLocaleDateString()}
                  </small>
                </div>

                <span className="status status-pending">
                  {item.status}
                </span>

                <p>{item.description}</p>

                {item.admin_note && (
                  <small>Admin note: {item.admin_note}</small>
                )}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

