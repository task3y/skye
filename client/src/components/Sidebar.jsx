import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="nav-brand">
          <img
            src="/src/assets/Cherry.jpg"
            alt="Skye"
            className="nav-logo-dot"
          />
          <span className="nav-brand-name">Skye</span>
        </div>
      </div>

      <div className="sidebar-nav">
        <NavLink
          to="/chat"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span className="material-symbols-rounded">chat</span>
          <span className="nav-label">Business Chat</span>
        </NavLink>

        <NavLink
          to="/support"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span className="material-symbols-rounded">build</span>
          <span className="nav-label">Support Chat</span>
        </NavLink>

        <NavLink
          to="/catalog"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span className="material-symbols-rounded">smart_toy</span>
          <span className="nav-label">Catalog</span>
        </NavLink>
        <NavLink
          to="/search"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span className="material-symbols-rounded">search</span>
          <span className="nav-label">Search</span>
        </NavLink>
        <NavLink
          to="/order"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span className="material-symbols-rounded">receipt_long</span>
          <span className="nav-label">Order</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
