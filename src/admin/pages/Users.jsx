import { useState } from "react";
import axios from "axios";
import "./Users.css";

const API_BASE = "http://127.0.0.1:8000/api/v1"; // ← Exact match to your project urls.py

export default function Users() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      showToast("Passwords do not match!", "error");
      return;
    }

    const token = localStorage.getItem("access_token");
    if (!token) {
      showToast("Please login as admin first!", "error");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${API_BASE}/admin/create-sales-user/`, // ← Exact match to your Django URL
        {
          username: form.username,
          password: form.password,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`, // Required for admin endpoint
          },
        }
      );

      showToast("Sales user created successfully!", "success");
      setForm({ username: "", password: "", confirmPassword: "" });
    } catch (err) {
      console.error("User creation error:", err);
      const msg =
        err.response?.data?.error ||
        err.response?.data?.username?.[0] ||
        err.response?.data?.password?.[0] ||
        "Failed to create user. Check username/password.";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-user">
      <h2>Create Sales User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create User"}
        </button>
      </form>

      {/* Toast Popup */}
      {toast.message && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}