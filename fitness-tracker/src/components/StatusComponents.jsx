import React from "react";

export const LoadingSpinner = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "60vh", gap: "1rem" }}>
    <div style={{
      width: "48px", height: "48px",
      border: "4px solid #2e2e3f",
      borderTop: "4px solid #8b5cf6",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite",
    }} />
    <p style={{ color: "#94a3b8" }}>Loading activities...</p>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export const ErrorMessage = ({ message }) => (
  <div style={{ padding: "2rem", display: "flex", justifyContent: "center" }}>
    <div style={{
      background: "#1e1e2f", border: "1px solid #ef4444",
      borderRadius: "12px", padding: "2rem", maxWidth: "500px", textAlign: "center",
    }}>
      <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>⚠️</div>
      <h3 style={{ color: "#ef4444", marginBottom: "0.5rem" }}>Failed to Load Data</h3>
      <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>{message}</p>
      <button
        onClick={() => window.location.reload()}
        style={{ marginTop: "1.5rem", padding: "0.6rem 1.5rem", background: "#8b5cf6", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}
      >
        Retry
      </button>
    </div>
  </div>
);