<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';

// Customer-side imports
import Navbar from './components/layout/navbar.js';
import ProductList from './components/layout/product-list.js';
import ViewDetail from './components/layout/viewdetail.js';
import CartDrawer from './components/cart/cart-drawer.js';
import PaymentForm from './components/cart/payment-form.js';

// Admin-side imports
import AdminRoutes from './admin/AdminRoutes';
import AdminLogin from './admin/pages/AdminLogin';

// Protected Route for Admin
=======
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminRoutes from "./admin/AdminRoutes";
import AdminLogin from "./admin/pages/AdminLogin"; 

// Protected Route Component
>>>>>>> eaf16dcf572beef676b61f765be87033797ed5c4
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("access_token");
  return token ? children : <Navigate to="/admin/login" replace />;
};

<<<<<<< HEAD
// Public Route for Admin Login (redirect if already logged in)
=======
// Public Route (for login) - redirect if already logged in
>>>>>>> eaf16dcf572beef676b61f765be87033797ed5c4
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem("access_token");
  return token ? <Navigate to="/admin/dashboard" replace /> : children;
};

<<<<<<< HEAD
// Main Customer App Component (with its own state and logic)
function CustomerApp() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cart state
  const [cartItems, setCartItems] = useState([]);

  // Customer info state for checkout
  const [customerInfo, setCustomerInfo] = useState({
    username: '',
    phone: ''
  });

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/v1/products/");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Add to Cart Logic (unchanged)
  const addToCart = (newSelection) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) =>
          item.id === newSelection.id &&
          item.size === newSelection.size &&
          item.color === newSelection.color
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + (newSelection.quantity || 1)
        };
        return updatedItems;
      }

      return [...prevItems, { ...newSelection, quantity: newSelection.quantity || 1 }];
    });

    navigate('/cart');
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => navigate('/cart')}
      />

      <Routes>
        <Route path="/" element={<ProductList products={products} loading={loading} />} />

        <Route
          path="/product/:id"
          element={
            <ViewDetail
              onAddToCart={addToCart}
              products={products}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartDrawer
              items={cartItems}
              setItems={setCartItems}
              customerInfo={customerInfo}
              setCustomerInfo={setCustomerInfo}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <PaymentForm
              items={cartItems}
              setItems={setCartItems}
            />
          }
        />

        {/* Optional: redirect any unknown customer path */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

// Main App - Root Router
export default function App() {
  return (
    <Routes>
      {/* Customer-facing routes (root level) */}
      <Route path="/*" element={<CustomerApp />} />

      {/* Admin Login (public) */}
=======
export default function App() {
  return (
    <Routes>
      {/* Public Login Page */}
>>>>>>> eaf16dcf572beef676b61f765be87033797ed5c4
      <Route
        path="/admin/login"
        element={
          <PublicRoute>
            <AdminLogin />
          </PublicRoute>
        }
      />

<<<<<<< HEAD
      {/* Protected Admin Dashboard and sub-routes */}
=======
      {/* Protected Admin Routes */}
>>>>>>> eaf16dcf572beef676b61f765be87033797ed5c4
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute>
            <AdminRoutes />
          </ProtectedRoute>
        }
      />
<<<<<<< HEAD
=======

      {/* Redirect root or unknown paths */}
      <Route path="/" element={<Navigate to="/admin/login" replace />} />
      <Route path="*" element={<Navigate to="/admin/login" replace />} />
>>>>>>> eaf16dcf572beef676b61f765be87033797ed5c4
    </Routes>
  );
}