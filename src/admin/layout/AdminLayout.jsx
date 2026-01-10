import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import "./adminLayout.css";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="admin-layout">
      {/* HEADER ON TOP */}
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

      {/* SIDEBAR + MAIN */}
      <div className="body-wrapper">
        <Sidebar isOpen={sidebarOpen} />
        <main className="admin-main" onClick={() => setSidebarOpen(false)}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
