"use client";
import { useState } from "react";
import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

export default function BypasserPage() {
  const [cookie, setCookie] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleBypass = async () => {
    if (cookie.length < 100) return;
    setLoading(true);
    try {
      // Bypass logic placeholder
      await new Promise((r) => setTimeout(r, 1500));
      setResult("Bypass successful! Cookie has been processed.");
    } catch {
      setResult("Error: Bypass failed. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0000", color: "white", position: "relative" }}>
      <Starfield />
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 20px" }}>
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

        <h2 style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "16px", alignSelf: "flex-start", maxWidth: "600px", width: "100%" }}>Bypasser</h2>

        <div style={{ width: "100%", maxWidth: "600px" }}>
          <textarea
            value={cookie}
            onChange={(e) => setCookie(e.target.value)}
            placeholder="Your Cookie Here.."
            style={{
              width: "100%", height: "160px",
              background: "rgba(20,0,0,0.8)",
              border: "1px dashed rgba(0,100,255,0.5)",
              color: "white", padding: "12px", borderRadius: "6px",
              outline: "none", resize: "vertical", fontSize: "13px",
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", fontSize: "12px", color: "#888" }}>
            <span>{cookie.length}/100 characters minimum</span>
            <div style={{ width: "120px", height: "4px", background: "rgba(255,255,255,0.1)", borderRadius: "2px" }}>
              <div style={{
                width: `${Math.min(100, (cookie.length / 100) * 100)}%`,
                height: "100%",
                background: cookie.length >= 100 ? "#4ade80" : "#cc0000",
                borderRadius: "2px",
                transition: "width 0.2s",
              }} />
            </div>
          </div>
          <button
            onClick={handleBypass}
            disabled={loading || cookie.length < 100}
            style={{
              width: "100%",
              background: cookie.length >= 100 ? "rgba(100,10,10,0.9)" : "rgba(60,10,10,0.5)",
              border: "none", color: "white", padding: "12px",
              borderRadius: "6px", cursor: cookie.length >= 100 ? "pointer" : "not-allowed",
              fontWeight: "600", fontSize: "15px",
            }}
          >
            {loading ? "Bypassing..." : "Bypass"}
          </button>

          {result && (
            <div style={{ marginTop: "12px", padding: "12px", background: "rgba(0,50,0,0.4)", border: "1px solid rgba(0,200,0,0.3)", borderRadius: "6px" }}>
              <p style={{ color: "#4ade80" }}>{result}</p>
            </div>
          )}
        </div>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
