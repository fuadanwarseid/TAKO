import { NavLink } from "react-router-dom";
import "./Sidebar.css"
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  Bell,
  BarChart3
} from "lucide-react";

export default function Sidebar({ isOpen }) {
  return (
    <aside className={`admin-sidebar ${isOpen ? "open" : ""}`}>
      <nav>
        <NavLink to="/admin/dashboard">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/admin/orders">
          <ShoppingCart size={18} />
          <span>all Orders</span>
        </NavLink>

        <NavLink to="/admin/products">
          <Package size={18} />
          <span>approved order</span>
        </NavLink>

        <NavLink to="/admin/users">
          <Users size={18} />
          <span>Users</span>
        </NavLink>

        <NavLink to="/admin/notifications">
          <Bell size={18} />
          <span>Notifications</span>
        </NavLink>

        <NavLink to="/admin/reports">
          <BarChart3 size={18} />
          <span>Reports</span>
        </NavLink>
      </nav>
    </aside>
  );
}
