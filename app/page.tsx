import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "#0a0000", color: "white", position: "relative" }}>
      <Starfield />
      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", padding: "20px" }}>
        {/* Title */}
        <h1 style={{ fontSize: "clamp(28px, 5vw, 48px)", fontWeight: "bold", marginBottom: "20px", display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ color: "#ff4444" }}>🛡</span>
          <span style={{ color: "white" }}>Vulcanic</span>
          <span style={{ color: "#ff4444" }}>🛡</span>
        </h1>

        {/* Discord Button */}
        <a
          href="https://discord.gg/xg4NaYTER8"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "white",
            color: "#333",
            padding: "10px 24px",
            borderRadius: "6px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "15px",
            marginBottom: "24px",
            border: "2px dashed rgba(255,200,0,0.6)",
          }}
        >
          <img src="/images/discord-logo.png" alt="Discord" style={{ width: "20px", height: "20px" }} />
          Join Discord
        </a>

        {/* Main Dashboard */}
        <div style={{
          background: "rgba(80,10,10,0.6)",
          border: "1px solid rgba(180,30,30,0.5)",
          borderRadius: "10px",
          padding: "24px",
          width: "100%",
          maxWidth: "500px",
          marginBottom: "20px",
        }}>
          <h2 style={{ textAlign: "center", fontSize: "18px", fontWeight: "bold", color: "#ff6666", marginBottom: "16px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
            <span>🛡</span> MAIN DASHBOARD <span>🛡</span>
          </h2>
          <div style={{ textAlign: "center", marginBottom: "16px", color: "#aaa", fontSize: "14px" }}>
            <div>TikTok - <span style={{ color: "#4ade80" }}>supported</span></div>
            <div>Browser - <span style={{ color: "#4ade80" }}>supported</span></div>
          </div>

          {/* Generator Button */}
          <a
            href="https://ddo-v26.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              background: "rgba(100,10,10,0.8)",
              border: "2px dashed rgba(255,200,0,0.6)",
              color: "white",
              padding: "12px",
              borderRadius: "6px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "16px",
              marginBottom: "12px",
              width: "100%",
            }}
          >
            👑 Generator
          </a>

          {/* Row buttons */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginBottom: "16px" }}>
            <Link href="/hyperlink" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              background: "rgba(80,10,10,0.8)",
              border: "1px dashed rgba(255,200,0,0.5)",
              color: "white",
              padding: "10px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: "500",
            }}>
              🔗 Hyperlink
            </Link>
            <Link href="/bypasser" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              background: "rgba(80,10,10,0.8)",
              border: "1px dashed rgba(255,200,0,0.5)",
              color: "white",
              padding: "10px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: "500",
            }}>
              🔄 Bypasser
            </Link>
            <Link href="/vouches" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              background: "rgba(80,10,10,0.8)",
              border: "1px dashed rgba(255,200,0,0.5)",
              color: "white",
              padding: "10px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: "500",
            }}>
              💬 Vouches
            </Link>
          </div>

          <p style={{ textAlign: "center", color: "#999", fontSize: "12px", fontStyle: "italic" }}>
            If the services are temporarily unavailable, please be patient as we are aware of this and working on fixing it asap
          </p>
        </div>

        {/* Beaming Resources */}
        <div style={{
          background: "rgba(80,10,10,0.6)",
          border: "1px solid rgba(180,30,30,0.5)",
          borderRadius: "10px",
          padding: "24px",
          width: "100%",
          maxWidth: "500px",
        }}>
          <h2 style={{ textAlign: "center", fontSize: "18px", fontWeight: "bold", color: "#ff6666", marginBottom: "16px" }}>
            Beaming Resources
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <Link href="/tutorials" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "rgba(60,10,10,0.6)",
              border: "1px dashed rgba(255,200,0,0.4)",
              color: "white",
              padding: "12px 16px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
            }}>
              Tutorials <span>↗</span>
            </Link>
            <Link href="/methods" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "rgba(60,10,10,0.6)",
              border: "1px dashed rgba(255,200,0,0.4)",
              color: "white",
              padding: "12px 16px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
            }}>
              Methods <span>↗</span>
            </Link>
            <Link href="/webhook-spammer" style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "rgba(60,10,10,0.6)",
              border: "1px dashed rgba(255,200,0,0.4)",
              color: "white",
              padding: "12px 16px",
              borderRadius: "6px",
              textDecoration: "none",
              fontSize: "14px",
            }}>
              Webhook Spammer <span>↗</span>
            </Link>
          </div>
        </div>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
