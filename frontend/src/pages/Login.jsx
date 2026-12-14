
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    username: location.state?.username || "",
    password: "",
    role: "donor"
  });

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const registered = Boolean(location.state?.registered);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      const user = await login(form.username.trim(), form.password);

      if (user.role !== "admin" && user.role !== form.role) {
        logout();
        setError(
          `This account is registered as a ${user.role}. Select the correct account type.`
        );
        return;
      }

      navigate(
        user.role === "beneficiary"
          ? "/beneficiary"
          : user.role === "admin"
          ? "/admin"
          : "/dashboard",
        { replace: true }
      );

    } catch (err) {
      const data = err.response?.data;

      setError(
        data?.detail ||
        data?.username?.[0] ||
        "Login could not be completed. Check your username, password and that the backend is running."
      );

    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-shell">

      <div className="auth-aside auth-photo login-photo">
        <span className="auth-mark">
          <i className="bi bi-mortarboard-fill" />
        </span>

        <p className="eyebrow">WELCOME BACK TO EDUBRIDGE</p>

        <h1>
          Every contribution can change a learning story.
        </h1>

        <p>
          Sign in to manage your donations, follow support requests
          and stay connected to the EduBridge community.
        </p>

        <div className="auth-photo-caption">
          <i className="bi bi-book-half" /> Learn. Give. Grow.
        </div>
      </div>

      <form
        className="panel auth-card auth-modern"
        onSubmit={submit}
      >
        <p className="eyebrow">YOUR COMMUNITY AWAITS</p>

        <h1>Welcome back</h1>

        <p className="muted">
          Sign in to continue to your EduBridge space.
        </p>

        {registered && (
          <div className="alert success" role="status">
            Your account has been created successfully.
            Please sign in to continue.
          </div>
        )}

        {error && (
          <div className="alert error" role="alert">
            {error}
          </div>
        )}

        <label>
          Sign in as
          <select
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          >
            <option value="donor">Donor</option>
            <option value="beneficiary">Beneficiary</option>
          </select>
        </label>
        <br/>

        <label>
          Username
          <input
            name="username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            required
            autoComplete="username"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
            autoComplete="current-password"
          />
        </label>

        <button className="btn full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in securely"}
          <i className="bi bi-arrow-right ms-2" />
        </button>

        <p className="muted center">
          New to EduBridge?{" "}
          <Link to="/register">Create an account</Link>
        </p>

      </form>
    </div>
  );
}
