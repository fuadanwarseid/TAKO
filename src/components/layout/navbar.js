// Navbar.js
import React from "react";
import { Search, ShoppingBag } from "lucide-react";
import "./navbar.css";

const Navbar = ({ cartCount = 0, onCartClick }) => {
  return (
    <nav className="navbar">
      <div className="logo">
        <a href="/">
          <img src="/image.jpg" alt="Fashion.io" className="logo-img" />
        </a>
      </div>

      <div className="search-container">
        <Search className="search-icon" />
        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
        />
      </div>

      <div className="actions">
        {/* Cart button – opens CartDrawer */}
        <button className="action-btn cart-btn" onClick={onCartClick}>
          <ShoppingBag className="action-icon" />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
