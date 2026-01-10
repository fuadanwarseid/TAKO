import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  User, 
  Camera, 
  ChevronLeft, 
  CheckCircle2, 
  UploadCloud, 
  AlertCircle,
  Loader2
} from "lucide-react";
import "./payment-form.css";

const PaymentForm = ({ items, setItems }) => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [error, setError] = useState(null);

  // Form Local State
  const [username, setUsername] = useState("");
  const [screenshot, setScreenshot] = useState(null);
  const [fileName, setFileName] = useState("No file selected");

  // Calculate Subtotal
  const subtotal = items.reduce((acc, item) => {
    const itemPrice = parseFloat(item.price) || 0;
    const itemQty = item.quantity || 1;
    return acc + itemPrice * itemQty;
  }, 0);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      setScreenshot(e.target.files[0]);
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!screenshot) {
      setError("Please upload a payment screenshot.");
      return;
    }

    setIsProcessing(true);
    setError(null);

    // 1. Create FormData for Multipart/Form-Data upload
    const formData = new FormData();
    formData.append("username", username);
    formData.append("payment_screenshot", screenshot); // Ensure this matches Django field name
    formData.append("total_amount", subtotal.toFixed(2));
    
    // 2. Convert items array to string for transmission
    formData.append("items", JSON.stringify(items));

    try {
      const response = await fetch("http://127.0.0.1:8000/api/v1/order/create/", {
        method: "POST",
        // IMPORTANT: No headers for Content-Type. Browser sets it for FormData.
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setIsProcessing(false);
        setOrderComplete(true);
        setItems([]); // Clear global cart state
      } else {
        // Log the error from Django (400 Bad Request info)
        console.error("Server Error Data:", data);
        setError(data.message || data.detail || "Failed to submit order. Check all fields.");
        setIsProcessing(false);
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Unable to connect to the server. Please try again later.");
      setIsProcessing(false);
    }
  };

  if (orderComplete) {
    return (
      <div className="payment-success-container">
        <div className="success-card">
          <CheckCircle2 size={80} color="#10b981" strokeWidth={1.5} />
          <h1>Order Submitted!</h1>
          <p>Thank you <strong>{username}</strong>. We have received your screenshot and your order is being processed.</p>
          <button onClick={() => navigate("/")} className="return-home-btn">
            Return to Store
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-page-container">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn-simple">
          <ChevronLeft size={18} /> Back to Cart
        </button>

        <div className="payment-grid">
          {/* LEFT SIDE: INPUT FORM */}
          <form onSubmit={handleSubmit} className="payment-form-section">
            <div className="form-intro">
              <h2>Payment Verification</h2>
              <p>Please enter your name and upload your transfer screenshot.</p>
            </div>

            {error && (
              <div className="error-banner">
                <AlertCircle size={18} /> {error}
              </div>
            )}

            <section className="form-group">
              <label><User size={18} /> Account Username</label>
              <input 
                type="text" 
                placeholder="Full Name or Username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required 
              />
            </section>

            <section className="form-group">
              <label><Camera size={18} /> Payment Screenshot</label>
              <div className="file-upload-wrapper">
                <input 
                  type="file" 
                  id="screenshot" 
                  accept="image/*" 
                  onChange={handleFileChange} 
                />
                <label htmlFor="screenshot" className="file-upload-label">
                  <UploadCloud size={24} color={screenshot ? "#3b82f6" : "#94a3b8"} />
                  <span className={screenshot ? "file-ready" : ""}>{fileName}</span>
                  <small>JPG, PNG, or PDF accepted</small>
                </label>
              </div>
            </section>

            <button 
              type="submit" 
              className="pay-now-btn" 
              disabled={isProcessing}
            >
              {isProcessing ? (
                <><Loader2 className="spinner" size={18} /> Processing...</>
              ) : (
                `Submit Order ($${subtotal.toFixed(2)})`
              )}
            </button>
          </form>

          {/* RIGHT SIDE: MINI SUMMARY */}
          <div className="order-summary-sidebar">
            <h3>Your Order</h3>
            <div className="summary-items-list">
              {items.map((item, idx) => (
                <div key={idx} className="summary-item-mini">
                  <img 
                    src={item.image.startsWith("http") ? item.image : `http://127.0.0.1:8000${item.image}`} 
                    alt="" 
                  />
                  <div className="item-meta">
                    <span className="name">{item.name}</span>
                    <span className="qty">Quantity: {item.quantity}</span>
                  </div>
                  <span className="price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="grand-total-row">
              <span>Total amount</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;