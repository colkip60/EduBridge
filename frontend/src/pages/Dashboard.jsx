
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();

  const [payments, setPayments] = useState([]);
  const [donations, setDonations] = useState([]);

  // Load payment and donation history
  useEffect(() => {
    api.get("/payments/")
      .then((r) =>
        setPayments(
          Array.isArray(r.data) ? r.data : r.data.results || []
        )
      )
      .catch(() => {});

    api.get("/donations/")
      .then((r) =>
        setDonations(
          Array.isArray(r.data) ? r.data : r.data.results || []
        )
      )
      .catch(() => {});
  }, []);

  return (
    <section className="container donor-dashboard">

      {/* Welcome Section */}
      <div className="dashboard-welcome panel">
        <div>
          <p className="eyebrow">YOUR EDUBRIDGE SPACE</p>

          <h1>Welcome, {user?.username}.</h1>

          <p>
            Choose how you would like to make a difference today.
            Your donations and activity are saved to your account.
          </p>

          <div className="hero-actions">
            <Link className="btn" to="/checkout">
              Donate with M-Pesa
              <i className="bi bi-phone ms-1" />
            </Link>

            <Link className="btn btn-outline" to="/donate">
              Donate learning materials
            </Link>
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85"
          alt="Learners studying together in a classroom"
        />
      </div>

      {/* Dashboard Features */}
      <div className="dashboard-feature-grid">

        <Link
          to="/checkout"
          className="dashboard-feature feature-mpesa"
        >
          <span>
            <i className="bi bi-phone" />
          </span>

          <div>
            <h3>Make an M-Pesa donation</h3>

            <p>
              Contribute money securely using an M-Pesa prompt
              on your phone.
            </p>

            <strong>
              Donate now
              <i className="bi bi-arrow-right" />
            </strong>
          </div>
        </Link>

        <Link to="/donate" className="dashboard-feature">
          <span>
            <i className="bi bi-book-half" />
          </span>

          <div>
            <h3>Donate learning materials</h3>

            <p>
              Record books, stationery and other school supplies
              you wish to give.
            </p>

            <strong>
              Submit items
              <i className="bi bi-arrow-right" />
            </strong>
          </div>
        </Link>

        <Link to="/donations" className="dashboard-feature">
          <span>
            <i className="bi bi-clipboard2-check" />
          </span>

          <div>
            <h3>Track my donations</h3>

            <p>
              View the donations you have submitted and their
              current status.
            </p>

            <strong>
              View records
              <i className="bi bi-arrow-right" />
            </strong>
          </div>
        </Link>

        <Link to="/about" className="dashboard-feature">
          <span>
            <i className="bi bi-info-circle" />
          </span>

          <div>
            <h3>About EduBridge</h3>

            <p>
              Learn how the platform connects donors with learners
              needing support.
            </p>

            <strong>
              Learn more
              <i className="bi bi-arrow-right" />
            </strong>
          </div>
        </Link>

      </div>

      {/* M-Pesa Payment History */}
      <div className="panel table-panel dashboard-history">

        <div className="split">
          <h2>Your M-Pesa payment history</h2>

          <span className="status">
            {payments.length} records
          </span>
        </div>

        {payments.length === 0 ? (
          <p className="empty">
            No M-Pesa payments yet. Your payment records will appear
            here after you start a donation.
          </p>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Amount</th>
                  <th>Phone payment</th>
                  <th>Status</th>
                  <th>Receipt</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td>
                      KES {Number(payment.amount).toLocaleString()}
                    </td>

                    <td>M-Pesa</td>

                    <td>
                      <span
                        className={`status status-${String(
                          payment.status
                        ).toLowerCase()}`}
                      >
                        {payment.status}
                      </span>
                    </td>

                    <td>
                      {payment.provider_receipt || "—"}
                    </td>

                    <td>
                      {new Date(
                        payment.created_at
                      ).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Donation Count */}
        <p className="muted dashboard-donation-count">
          You have submitted {donations.length} learning-material
          donation {donations.length === 1 ? "record" : "records"}.
        </p>

      </div>

    </section>
  );
}
