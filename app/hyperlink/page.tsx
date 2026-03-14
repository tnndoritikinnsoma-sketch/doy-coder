"use client";
import { useState } from "react";
import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

const LINK_TYPES = [
  "Profile",
  "Game",
  "Group",
  "Catalog",
  "Asset",
  "Badge",
  "Place",
];

export default function HyperlinkPage() {
  const [linkType, setLinkType] = useState("Profile");
  const [url, setUrl] = useState("https://www.roblox.com/users/3095250/profile");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleShorten = async () => {
    if (!url.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`https://is.gd/create.php?format=json&url=${encodeURIComponent(url)}`);
      const data = await res.json();
      if (data.shorturl) {
        setResult(data.shorturl);
      } else {
        setResult("Error: Could not shorten URL");
      }
    } catch {
      setResult("Error: Failed to shorten URL");
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0000", color: "white", position: "relative" }}>
      <Starfield />
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "20px" }}>
        {/* Header */}
        <h1 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: "bold", marginBottom: "20px", display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ color: "#ff4444" }}>🛡</span>
          <span>DOY coder</span>
          <span style={{ color: "#ff4444" }}>🛡</span>
        </h1>

        <Link href="/" style={{
          display: "flex", alignItems: "center", gap: "6px",
          background: "white", color: "#333", padding: "8px 20px",
          borderRadius: "6px", textDecoration: "none", fontWeight: "600",
          marginBottom: "24px", border: "2px dashed rgba(255,200,0,0.6)",
        }}>
          ← Back to Dashboard
        </Link>

        {/* Card */}
        <div style={{
          background: "rgba(80,10,10,0.6)", border: "1px solid rgba(180,30,30,0.5)",
          borderRadius: "10px", padding: "24px", width: "100%", maxWidth: "500px",
        }}>
          <h2 style={{ textAlign: "center", fontSize: "18px", fontWeight: "bold", color: "#ff6666", marginBottom: "20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            <span>🛡</span> HYPERLINK SHORTENER <span>🛡</span>
          </h2>

          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "block", fontSize: "13px", color: "#aaa", marginBottom: "6px" }}>Link Type</label>
            <select
              value={linkType}
              onChange={(e) => setLinkType(e.target.value)}
              style={{
                width: "100%", background: "rgba(60,10,10,0.8)", border: "1px solid rgba(180,30,30,0.5)",
                color: "white", padding: "8px 12px", borderRadius: "4px", outline: "none", cursor: "pointer",
              }}
            >
              {LINK_TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Your link here"
            style={{
              width: "100%", background: "rgba(60,10,10,0.8)",
              border: "1px dashed rgba(255,200,0,0.5)", color: "white",
              padding: "10px 12px", borderRadius: "4px", outline: "none", marginBottom: "12px",
            }}
          />

          <button
            onClick={handleShorten}
            disabled={loading}
            style={{
              width: "100%", background: loading ? "rgba(100,10,10,0.5)" : "rgba(100,10,10,0.9)",
              border: "1px dashed rgba(255,200,0,0.5)", color: "white",
              padding: "10px", borderRadius: "4px", cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "600", fontSize: "14px",
            }}
          >
            {loading ? "Shortening..." : "Shorten URL"}
          </button>

          {result && (
            <div style={{ marginTop: "12px", padding: "10px", background: "rgba(0,50,0,0.4)", border: "1px solid rgba(0,200,0,0.3)", borderRadius: "4px" }}>
              <p style={{ fontSize: "13px", color: "#aaa", marginBottom: "4px" }}>Shortened URL:</p>
              <a href={result} target="_blank" rel="noopener noreferrer" style={{ color: "#4ade80", wordBreak: "break-all" }}>{result}</a>
            </div>
          )}
        </div>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
