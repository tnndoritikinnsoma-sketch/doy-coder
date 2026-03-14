"use client";
import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

export default function NotFound() {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0000", color: "white", position: "relative" }}>
      <Starfield />
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "120px", fontWeight: "bold", color: "#ff6666", lineHeight: 1 }}>404</h1>
        <h2 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "16px" }}>Oops! Page Not Found</h2>
        <p style={{ color: "#aaa", marginBottom: "32px", maxWidth: "500px" }}>
          The page you&apos;re looking for seems to have vanished into the digital void. Don&apos;t worry, even the best explorers sometimes take a wrong turn!
        </p>
        <div style={{ display: "flex", gap: "12px", marginBottom: "32px" }}>
          <Link href="/" style={{
            display: "flex", alignItems: "center", gap: "6px",
            background: "#cc0000", color: "white", padding: "10px 20px",
            borderRadius: "6px", textDecoration: "none", fontWeight: "600",
          }}>
            🏠 Back to Home
          </Link>
          <button onClick={() => history.back()} style={{
            display: "flex", alignItems: "center", gap: "6px",
            background: "rgba(80,80,80,0.5)", color: "white", padding: "10px 20px",
            borderRadius: "6px", border: "1px solid rgba(255,255,255,0.2)", cursor: "pointer", fontWeight: "600",
          }}>
            ← Go Back
          </button>
        </div>
        <div style={{
          background: "rgba(80,10,10,0.6)", border: "1px solid rgba(180,30,30,0.4)",
          borderRadius: "8px", padding: "20px", maxWidth: "400px", textAlign: "left",
        }}>
          <p style={{ fontWeight: "600", marginBottom: "12px" }}>🔄 What you can do:</p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", color: "#ccc", fontSize: "14px" }}>
            <li>• Check the URL for any typos</li>
            <li>• Visit our homepage to explore available tools</li>
            <li>• Try using the navigation menu</li>
            <li>• Contact support if you believe this is an error</li>
          </ul>
        </div>
        <p style={{ color: "#666", marginTop: "24px", fontSize: "14px" }}>Lost? That&apos;s okay, we&apos;ve all been there! 🚀</p>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
