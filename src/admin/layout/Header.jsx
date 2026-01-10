import React, { useState, useEffect } from "react";
import { Bell, User, Menu, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

export default function Header({ onMenuClick }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("Admin");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Extract username from token
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUsername(payload.username || payload.user || "Admin");
      } catch (e) {
        setUsername("Admin");
      }
    }
  }, []);

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
    setDropdownOpen(false);
  };

  const confirmLogout = () => {
    localStorage.removeItem("access_token");
    navigate("/admin/login");
  };

  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  return (
    <>
      <header className="admin-header">
        {/* LEFT: Company Name + Mobile menu */}
        <div className="header-left">
          <button className="menu-btn" onClick={onMenuClick}>
            <Menu size={20} />
          </button>
          <span className="company-name">TAKO</span>
        </div>

        {/* CENTER: Search */}
        <div className="header-center">
          <input type="text" placeholder="Search orders, products..." />
        </div>

        {/* RIGHT: Notifications + Profile */}
        <div className="header-right">
          <button className="icon-btn">
            <Bell size={20} />
            <span className="dot" />
          </button>

          {/* Profile with Dropdown */}
          <div className="profile-container">
            <div
              className="profile"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              <User size={18} />
              <span className="profile-name">{username}</span>
            </div>

            {dropdownOpen && (
              <div className="profile-dropdown">
                <button onClick={handleLogoutClick} className="dropdown-item">
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Logout Confirmation Popup */}
      {showLogoutConfirm && (
        <div className="modal-overlay">
          <div className="confirm-modal">
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to log out?</p>
            <div className="modal-actions">
              <button onClick={confirmLogout} className="confirm-btn">
                Yes, Logout
              </button>
              <button onClick={cancelLogout} className="cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}