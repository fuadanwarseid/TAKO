import { useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const API_BASE = "http://127.0.0.1:8000/api/v1"; // ← Exact match to your project urls.py

export default function Dashboard() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    tshirt_type: "",
    available_colors: "",
    available_sizes: "",
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "" });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image" && files && files[0]) {
      setForm({ ...form, image: files[0] });
      setImagePreview(URL.createObjectURL(files[0]));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleDiscardImage = () => {
    setForm({ ...form, image: null });
    setImagePreview(null);
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: "" }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("access_token");
    if (!token) {
      showToast("Please login as admin first!", "error");
      return;
    }

    const data = new FormData();
    data.append("name", form.name);
    data.append("description", form.description);
    data.append("price", form.price);
    data.append("tshirt_type", form.tshirt_type);
    data.append(
      "available_colors",
      JSON.stringify(form.available_colors.split(",").map((c) => c.trim()))
    );
    data.append(
      "available_sizes",
      JSON.stringify(form.available_sizes.split(",").map((s) => s.trim()))
    );
    if (form.image) data.append("image", form.image);

    try {
      setLoading(true);

      await axios.post(
        `${API_BASE}/admin/product/create/`, // ← Exact match to your Django URL
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            // Axios automatically sets correct Content-Type with boundary for FormData
          },
        }
      );

      showToast("Product created successfully!", "success");

      // Reset form
      setForm({
        name: "",
        description: "",
        price: "",
        tshirt_type: "",
        available_colors: "",
        available_sizes: "",
        image: null,
      });
      setImagePreview(null);
    } catch (err) {
      console.error("Product creation error:", err);
      const msg =
        err.response?.data?.detail ||
        err.response?.data?.non_field_errors?.[0] ||
        Object.values(err.response?.data || {})[0] ||
        "Failed to create product. Check fields and try again.";
      showToast(msg, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-product">
      <h2>Create Product</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          name="price"
          type="number"
          step="0.01"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          name="tshirt_type"
          placeholder="T-shirt type (Round neck, Polo...)"
          value={form.tshirt_type}
          onChange={handleChange}
          required
        />

        <input
          name="available_colors"
          placeholder="Colors (comma separated, e.g. Red, Blue)"
          value={form.available_colors}
          onChange={handleChange}
        />

        <input
          name="available_sizes"
          placeholder="Sizes (S,M,L,XL)"
          value={form.available_sizes}
          onChange={handleChange}
        />

        <div className="image-upload">
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
          />

          {imagePreview && (
            <div className="preview-container">
              <img src={imagePreview} alt="Preview" className="preview-image" />
              <button
                type="button"
                className="discard-btn"
                onClick={handleDiscardImage}
              >
                ×
              </button>
            </div>
          )}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Product"}
        </button>
      </form>

      {/* Toast Message */}
      {toast.message && (
        <div className={`toast ${toast.type}`}>{toast.message}</div>
      )}
    </div>
  );
}