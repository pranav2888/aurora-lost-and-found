import React from "react";

function PageLoader() {
  return (
    <div
      className="container"
      role="status"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "45vh",
        gap: "12px",
        color: "var(--text-muted, #6B7280)"
      }}
    >
      <div
        style={{
          width: "34px",
          height: "34px",
          border: "3px solid var(--border-color, #CCEAE6)",
          borderTopColor: "var(--teal, #0FA3A3)",
          borderRadius: "50%",
          animation: "auroraPageSpin 0.8s linear infinite"
        }}
      />
      <span>Loading page...</span>
      <style>{`@keyframes auroraPageSpin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default PageLoader;
