import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminRoutes from "./admin/AdminRoutes";
import AdminLogin from "./admin/pages/AdminLogin"; 

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("access_token");
  return token ? children : <Navigate to="/admin/login" replace />;
};

// Public Route (for login) - redirect if already logged in
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("access_token");
  return token ? <Navigate to="/admin/dashboard" replace /> : children;
};

export default function App() {
  return (
    <Routes>
      {/* Public Login Page */}
      <Route
        path="/admin/login"
        element={
          <PublicRoute>
            <AdminLogin />
          </PublicRoute>
        }
      />

      {/* Protected Admin Routes */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <AdminRoutes />
          </ProtectedRoute>
        }
      />

      {/* Redirect root or unknown paths */}
      <Route path="/" element={<Navigate to="/admin/login" replace />} />
      <Route path="*" element={<Navigate to="/admin/login" replace />} />
    </Routes>
  );
}