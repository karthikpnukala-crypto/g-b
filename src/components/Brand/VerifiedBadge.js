import React from "react";

export default function VerifiedBadge({ dark = false }) {
  return (
    <span
      title="Verified Business"
      aria-label="Verified Business"
      style={{
        width: 18,
        height: 18,
        display: "inline-grid",
        placeItems: "center",
        borderRadius: 999,
        background: "#2a9df4",
        boxShadow: dark ? "0 0 0 2px #202c33" : "0 0 0 2px #fff",
        flexShrink: 0
      }}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
        <path
          d="M20 6.7 9.6 17.1 4 11.5"
          stroke="#fff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

