import React, { useState, useEffect } from "react";
import axios from "axios";
import "./product.css"; // Same CSS as Orders.css, or copy if separate

const API_BASE = "http://127.0.0.1:8000/api/v1";

export default function ApprovedOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [enlargedImage, setEnlargedImage] = useState(null);
  const [delivering, setDelivering] = useState(false);

  useEffect(() => {
    fetchApprovedOrders();
  }, []);

  const fetchApprovedOrders = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setError("Please login first");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(`${API_BASE}/admin/orders/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Filter only CONFIRMED (approved) orders
      const approvedOrders = res.data.filter(order => order.status === "CONFIRMED");
      setOrders(approvedOrders);
      setLoading(false);
    } catch (err) {
      setError("Failed to load approved orders.");
      setLoading(false);
    }
  };

  const viewDetails = (order) => {
    setSelectedOrder(order);
  };

  const closeDetails = () => {
    setSelectedOrder(null);
  };

  const enlargeImage = (imageUrl) => {
    setEnlargedImage(imageUrl);
  };

  const closeEnlargedImage = () => {
    setEnlargedImage(null);
  };

  const handleMarkDelivered = async () => {
    if (!selectedOrder) return;

    const token = localStorage.getItem("access_token");
    setDelivering(true);

    try {
      // You can create a new endpoint like /admin/order/deliver/<pk>/ or reuse confirm
      // For now, we'll simulate by removing it (or you can create a new API)
      // If you have a deliver endpoint, replace the URL below
      await axios.patch(`${API_BASE}/admin/order/confirm/${selectedOrder.id}/`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Remove from list (or update status if you add "DELIVERED" in backend)
      setOrders(orders.filter(order => order.id !== selectedOrder.id));
      closeDetails();
    } catch (err) {
      alert("Failed to mark as delivered.");
    } finally {
      setDelivering(false);
    }
  };

  if (loading) return <div className="loading">Loading approved orders...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="orders-container">
      <h2>Approved Orders (Delivery Management)</h2>

      {orders.length === 0 ? (
        <p className="no-orders">No approved orders waiting for delivery.</p>
      ) : (
        <div className="orders-table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customer_name}</td>
                  <td>{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="status-on-progress">
                    On Progress
                  </td>
                  <td>
                    <button onClick={() => viewDetails(order)} className="view-btn">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Details Modal */}
      {selectedOrder && (
        <div className="modal-overlay" onClick={closeDetails}>
          <div className="order-details-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeDetails}>
              ×
            </button>

            <h3>Order #{selectedOrder.id} - On Progress</h3>

            <div className="order-info-grid">
              <div className="info-item">
                <strong>Customer:</strong> {selectedOrder.customer_name}
              </div>
              <div className="info-item">
                <strong>Date:</strong> {new Date(selectedOrder.created_at).toLocaleString()}
              </div>
            </div>

            <div className="items-section">
              <h4>Ordered Items</h4>
              <div className="items-grid">
                {selectedOrder.cart.items.map((item) => (
                  <div key={item.id} className="item-card">
                    <p><strong>Product ID:</strong> {item.product}</p>
                    <p><strong>Quantity:</strong> {item.quantity}</p>
                    <p><strong>Size:</strong> {item.size}</p>
                    <p><strong>Color:</strong> {item.color}</p>
                    <p><strong>Total Price:</strong> ETB {item.total_price}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="payment-section">
              <h4>Payment Proof</h4>
              {selectedOrder.payment_screenshot ? (
                <div className="image-container">
                  <img
                    src={selectedOrder.payment_screenshot}
                    alt="Payment Proof"
                    className="payment-image"
                    onClick={() => enlargeImage(selectedOrder.payment_screenshot)}
                  />
                  <p className="zoom-hint">Click to view full size</p>
                </div>
              ) : (
                <p>No payment screenshot uploaded.</p>
              )}
            </div>

            {/* Mark as Delivered Button */}
            <div className="approve-section">
              <button
                onClick={handleMarkDelivered}
                disabled={delivering}
                className="deliver-btn"
              >
                {delivering ? "Marking..." : "Mark as Delivered"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Screen Image */}
      {enlargedImage && (
        <div className="fullscreen-image-overlay" onClick={closeEnlargedImage}>
          <button className="fullscreen-close-btn" onClick={closeEnlargedImage}>
            ×
          </button>
          <img src={enlargedImage} alt="Full size" className="fullscreen-image" />
        </div>
      )}
    </div>
  );
}