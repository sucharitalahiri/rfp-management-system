import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import "./layout.css";

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="layout-container">

      {/* Sidebar */}
      <aside className={collapsed ? "sidebar collapsed" : "sidebar"}>
        <div className="sidebar-header">
          {!collapsed && <h2>Management</h2>}
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? "➡" : "⬅"}
          </button>
        </div>

        <nav className="sidebar-menu">
          <Link to="/vendors" className="menu-item">
            <span>📦</span>
            {!collapsed && <span>Vendors</span>}
          </Link>

          <Link to="/rfps" className="menu-item">
            <span>📝</span>
            {!collapsed && <span>RFPs</span>}
          </Link>

          <Link to="/proposals" className="menu-item">
            <span>📄</span>
            {!collapsed && <span>Proposals</span>}
          </Link>

          <Link to="/compare" className="menu-item">
            <span>⚖</span>
            {!collapsed && <span>Compare</span>}
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <div className="main-area">
        
        {/* Top navbar */}
        <header className="top-nav">
          <h3>Procurement System</h3>
        </header>

        {/* Page content */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
