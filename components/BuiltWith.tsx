"use client";
import { useState } from "react";

export default function BuiltWith() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div
      id="built-with-banner"
      style={{
        position: "fixed",
        bottom: "16px",
        right: "16px",
        zIndex: 1000,
        background: "rgba(20,0,0,0.9)",
        border: "1px solid rgba(180,30,30,0.5)",
        borderRadius: "8px",
        padding: "8px 12px",
        display: "flex",
        alignItems: "center",
        gap: "4px",
        fontSize: "14px",
        color: "white",
      }}
    >
      <a
        href="https://v0.dev"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "4px" }}
      >
        Built with{" "}
        <svg fill="currentColor" viewBox="0 0 147 70" xmlns="http://www.w3.org/2000/svg" style={{ width: "20px", height: "20px" }}>
          <path d="M56 50.2031V4H70V60.1562C70 65.5928 65.5928 70 60.1562 70C57.5605 70 54.9982 68.9992 53.1562 67.1573L0 14H19.7969L56 50.2031Z" />
          <path d="M147 56H133V23.9531L100.953 56H133V70H77 61.1856 77 50.3125V14H91V46.1562L123.156 14H91V0H147 56H133V23.9531" />
        </svg>
      </a>
      <button
        onClick={() => setVisible(false)}
        aria-label="Close"
        style={{
          background: "none",
          border: "none",
          color: "white",
          cursor: "pointer",
          padding: "2px",
          marginLeft: "4px",
          borderRadius: "2px",
          display: "flex",
          alignItems: "center",
          opacity: 0.7,
        }}
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
