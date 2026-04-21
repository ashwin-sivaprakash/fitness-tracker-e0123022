import React from "react";
import { NavLink } from "react-router-dom";

const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    style={({ isActive }) => ({
      display: "flex", alignItems: "center", gap: "0.7rem",
      padding: "0.7rem 0.9rem", borderRadius: "8px",
      color: isActive ? "#fff" : "#64748b",
      background: isActive ? "#8b5cf6" : "transparent",
      fontWeight: isActive ? "600" : "500",
      fontSize: "0.92rem", marginBottom: "0.3rem",
      textDecoration: "none", transition: "all 0.15s ease",
    })}
  >
    <span>{icon}</span>{label}
  </NavLink>
);

const MainLayout = ({ children }) => (
  <div style={{ display: "flex", minHeight: "100vh" }}>
    <nav style={{
      position: "fixed", top: 0, left: 0, width: "210px", height: "100vh",
      background: "#13131f", borderRight: "1px solid #1e1e3f",
      display: "flex", flexDirection: "column", zIndex: 100,
    }}>
      <div style={{ padding: "1.5rem 1.2rem", borderBottom: "1px solid #1e1e3f", marginBottom: "0.5rem" }}>
        <div style={{ fontSize: "1.1rem", fontWeight: "800", color: "#8b5cf6" }}>🏋️ FitTracker</div>
        <div style={{ fontSize: "0.75rem", color: "#475569", marginTop: "0.2rem" }}>CA2 Assessment</div>
      </div>
      <div style={{ padding: "0 0.8rem", flex: 1 }}>
        <NavItem to="/activities" icon="🏃" label="Activities" />
        <NavItem to="/filter" icon="🔍" label="Filter" />
        <NavItem to="/stats" icon="📊" label="Stats" />
      </div>
      <div style={{ padding: "1rem 1.2rem", borderTop: "1px solid #1e1e3f", fontSize: "0.75rem", color: "#475569" }}>
        <div>E0323002</div><div>S Ashwin</div>
      </div>
    </nav>
    <main style={{ marginLeft: "210px", flex: 1, minHeight: "100vh", background: "#0f0f1a" }}>
      {children}
    </main>
  </div>
);

export default MainLayout;