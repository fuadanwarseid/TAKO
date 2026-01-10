import React from "react";
import { 
  ChevronLeft, 
  Trash2, 
  ShoppingBag, 
  ArrowRight,
  Plus,
  Minus
} from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import "./cartdrawer.css";

const CartDrawer = ({ items, setItems }) => {
  const navigate = useNavigate();

  // Calculate Subtotal (quantity applies to all selected colors combined)
  const subtotal = items.reduce((acc, item) => {
    const itemPrice = parseFloat(item.price) || 0;
    const itemQty = item.quantity || 1;
    return acc + itemPrice * itemQty;
  }, 0);

  // Remove entire item from cart
  const removeItem = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems);
  };

  // Update quantity (applies to entire item regardless of multiple colors)
  const updateQuantity = (index, delta) => {
    const newItems = [...items];
    const currentQty = newItems[index].quantity || 1;
    const newQty = Math.max(1, currentQty + delta);
    newItems[index] = { ...newItems[index], quantity: newQty };
    setItems(newItems);
  };

  return (
    <div className="cart-page">
      <div className="container">
        {/* Header Navigation */}
        <div className="cart-header">
          <button onClick={() => navigate(-1)} className="back-btn" type="button">
            <ChevronLeft size={20} />
            <span>Continue Shopping</span>
          </button>
          <h1 className="page-main-title">
            <ShoppingBag size={24} /> Your Shopping Bag
          </h1>
        </div>

        <div className="cart-content-full">
          {items.length === 0 ? (
            <div className="empty-state-full">
              <div className="empty-icon">🛒</div>
              <h2>Your bag is empty</h2>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <Link to="/" className="shop-link-btn">Explore Products</Link>
            </div>
          ) : (
            <div className="cart-main-layout">
              {/* Items List */}
              <div className="items-container-full">
                <div className="table-header">
                  <span>Product</span>
                  <span>Details</span>
                  <span>Quantity</span>
                  <span>Total</span>
                  <span></span>
                </div>

                {items.map((item, index) => (
                  <div key={index} className="cart-item-row">
                    <div className="item-img-cell">
                      <img
                        src={item.image?.startsWith("http") ? item.image : `http://127.0.0.1:8000${item.image}`}
                        alt={item.name}
                      />
                    </div>

                    <div className="item-info-cell">
                      <h4>{item.name}</h4>
                      <p className="variant-text">
                        Size: <span>{item.size}</span> | Colors:{" "}
                        <span>
                          {Array.isArray(item.colors) && item.colors.length > 0
                            ? item.colors.join(", ")
                            : "N/A"}
                        </span>
                      </p>
                    </div>

                    <div className="item-qty-cell">
                      <div className="qty-control">
                        <button onClick={() => updateQuantity(index, -1)}><Minus size={14} /></button>
                        <span>{item.quantity || 1}</span>
                        <button onClick={() => updateQuantity(index, 1)}><Plus size={14} /></button>
                      </div>
                    </div>

                    <div className="item-price-cell">
                      ${(parseFloat(item.price) * (item.quantity || 1)).toFixed(2)}
                    </div>

                    <div className="item-action-cell">
                      <button className="remove-icon-btn" onClick={() => removeItem(index)}>
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Summary Bar */}
              <div className="cart-summary-footer">
                <div className="summary-details">
                  <div className="summary-item">
                    <span>Subtotal:</span>
                    <strong>${subtotal.toFixed(2)}</strong>
                  </div>
                  <p className="shipping-notice">Shipping and taxes calculated at checkout.</p>
                </div>
                
                <div className="summary-actions">
                  <button 
                    className="checkout-proceed-btn"
                    onClick={() => navigate("/checkout")}
                  >
                    Proceed to Checkout <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
