
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function DonationForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    item_name: "",
    quantity: 1,
    description: ""
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Update form fields
  function update(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  // Submit donation
  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      await api.post("/donations/", {
        ...form,
        quantity: Number(form.quantity)
      });

      navigate("/donations", {
        state: {
          message: "Donation submitted successfully."
        }
      });

    } catch (err) {
      const data = err.response?.data;

      setError(
        data
          ? JSON.stringify(data)
          : "Unable to submit donation."
      );

    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="container narrow">

      {/* Page Heading */}
      <div className="page-heading">
        <p className="eyebrow">MAKE A CONTRIBUTION</p>

        <h1>Submit a donation</h1>

        <p className="muted">
          Tell us which school supplies you would like to donate.
        </p>
      </div>

      {/* Donation Form */}
      <form
        className="panel form-panel"
        onSubmit={submit}
      >

        {error && (
          <div className="alert error">
            {error}
          </div>
        )}

        {/* Item Name */}
        <label>
          Item name

          <input
            name="item_name"
            value={form.item_name}
            onChange={update}
            placeholder="e.g. Exercise books"
            required
            maxLength="150"
          />
        </label>

        {/* Quantity */}
        <label>
          Quantity

          <input
            name="quantity"
            type="number"
            min="1"
            value={form.quantity}
            onChange={update}
            required
          />
        </label>

        {/* Description */}
        <label>
          Description

          <textarea
            name="description"
            rows="4"
            value={form.description}
            onChange={update}
            placeholder="Add any useful details (optional)"
          />
        </label>

        {/* Form Buttons */}
        <div className="form-actions">

          <button
            type="button"
            className="btn btn-outline"
            onClick={() => navigate("/dashboard")}
          >
            Cancel
          </button>

          <button
            className="btn"
            disabled={busy}
          >
            {busy ? "Submitting..." : "Submit donation"}
          </button>

        </div>

      </form>
    </section>
  );
}
