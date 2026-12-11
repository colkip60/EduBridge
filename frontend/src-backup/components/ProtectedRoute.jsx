import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ adminOnly = false, role = null }) {
  const { user, loading } = useAuth();
  if (loading) return <main className="container py-5">Loading account…</main>;
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && !user.is_admin) return <Navigate to="/dashboard" replace />;
  if (role && user.role !== role && !user.is_admin) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}
