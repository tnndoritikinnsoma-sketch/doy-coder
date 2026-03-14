"use client";
import { useState } from "react";
import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

const METHODS = [
  {
    id: 1,
    name: "Dualhook Method (OP)",
    type: "technical",
    description: "The most powerful dual-hook implementation with exceptional success rates. This advanced technique simultaneously targets multiple authentication vectors for maximum effectiveness.",
    effectiveness: 5.0,
    successRate: "85-90%",
    features: ["Dual-layer authentication bypass", "Improved cookie handling", "+2 more features"],
    tags: ["hook", "authentication", "session", "+1"],
    downloads: 9245,
    level: "Advanced",
    icon: "⚡",
    color: "#ff4444",
  },
  {
    id: 2,
    name: "TikTok Method (OP)",
    type: "viral",
    isNew: true,
    description: "Leverage TikTok's massive platform to deploy highly effective beaming strategies. This method uses viral content to attract targets and sophisticated social engineering techniques.",
    effectiveness: 5.0,
    successRate: "80-95%",
    features: ["TikTok platform integration", "Social proof mechanisms", "+2 more features"],
    tags: ["tiktok", "social", "viral", "+1"],
    downloads: 10389,
    level: "Intermediate",
    icon: "🎵",
    color: "#ff4444",
  },
  {
    id: 3,
    name: "Autohar Method",
    type: "technical",
    isNew: true,
    description: "A technical method that tricks victims into revealing their own cookies while thinking they're getting access to someone else's account. Uses developer console and social engineering.",
    effectiveness: 5.0,
    successRate: "75-85%",
    features: ["Developer console exploitation", "Self-cookie extraction", "+2 more features"],
    tags: ["technical", "cookies", "console", "social", "+1"],
    downloads: 8750,
    level: "Intermediate",
    icon: "</>",
    color: "#ff4444",
  },
  {
    id: 4,
    name: "Please Donate Method (OP👑)",
    type: "social",
    isNew: true,
    description: "Target players in PLS DONATE games by offering private server giveaways and exclusive items. This method exploits the desire for free items and exclusive access.",
    effectiveness: 5.0,
    successRate: "80-90%",
    features: ["Private server access offers", "Exclusive item giveaway simulation", "+2 more features"],
    tags: ["donate", "game-specific", "giveaway", "robux", "+1"],
    downloads: 10245,
    level: "Beginner",
    icon: "👑",
    color: "#ff4444",
  },
  {
    id: 5,
    name: "Adopt Me Method",
    type: "social",
    description: "Specialized method targeting Adopt Me players with customized approaches. This method leverages the high-value pet economy to create convincing scenarios.",
    effectiveness: 4.0,
    successRate: "70-80%",
    features: ["Pet trading scam templates", "Fake pet duplication offers", "+2 more features"],
    tags: ["adoptme", "game", "pets", "+1"],
    downloads: 8876,
    level: "Beginner",
    icon: "🐾",
    color: "#fbbf24",
  },
  {
    id: 6,
    name: "Fake Friend Method",
    type: "social",
    description: "Advanced social engineering method that uses compromised accounts to target the victim's friends list. Exploits pre-established trust relationships for high success rates.",
    effectiveness: 5.0,
    successRate: "85-95%",
    features: ["Trust exploitation techniques", "Friend list targeting", "+2 more features"],
    tags: ["social", "friends", "trust", "impersonation", "+1"],
    downloads: 9876,
    level: "Intermediate",
    icon: "👥",
    color: "#ff4444",
  },
];

const levelColor = (level: string) => {
  if (level === "Advanced") return "#ff4444";
  if (level === "Intermediate") return "#fbbf24";
  return "#4ade80";
};

const typeColor = (type: string) => {
  if (type === "technical") return "#3b82f6";
  if (type === "viral") return "#8b5cf6";
  return "#10b981";
};

export default function MethodsPage() {
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [levelFilter, setLevelFilter] = useState("All");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = METHODS.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.description.toLowerCase().includes(search.toLowerCase());
    const matchLevel = levelFilter === "All" || m.level === levelFilter;
    return matchSearch && matchLevel;
  });

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < Math.floor(rating) ? "#fbbf24" : "#444", fontSize: "12px" }}>★</span>
    ));
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0000", color: "white", position: "relative" }}>
      <Starfield />
      <div style={{ position: "relative", zIndex: 1, padding: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <Link href="/" style={{
            display: "flex", alignItems: "center", gap: "6px",
            background: "rgba(20,0,0,0.8)", border: "1px solid rgba(180,30,30,0.5)",
            color: "white", padding: "8px 16px", borderRadius: "6px", textDecoration: "none", fontSize: "14px",
          }}>
            ← Back to Home
          </Link>
        </div>

        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <h1 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: "bold", color: "#ff6666", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
            <span>🛡</span> Vulcanic Methods <span>🛡</span>
          </h1>
        </div>

        {/* Search & Filters */}
        <div style={{ maxWidth: "900px", margin: "0 auto 16px", display: "flex", gap: "8px" }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search methods..."
            style={{
              flex: 1, background: "rgba(30,0,0,0.8)",
              border: "1px dashed rgba(255,200,0,0.4)", color: "white",
              padding: "10px 16px", borderRadius: "6px", outline: "none",
            }}
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            style={{
              background: "rgba(60,10,10,0.6)", border: "1px solid rgba(180,30,30,0.4)",
              color: "white", padding: "10px 16px", borderRadius: "6px", cursor: "pointer",
            }}
          >
            ⚙ Filters
          </button>
        </div>

        {showFilters && (
          <div style={{ maxWidth: "900px", margin: "0 auto 16px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {["All", "Beginner", "Intermediate", "Advanced"].map((l) => (
              <button
                key={l}
                onClick={() => setLevelFilter(l)}
                style={{
                  padding: "6px 14px", borderRadius: "20px", cursor: "pointer", fontSize: "13px",
                  background: levelFilter === l ? "#cc0000" : "rgba(60,10,10,0.6)",
                  border: "1px solid rgba(180,30,30,0.4)", color: "white",
                }}
              >
                {l}
              </button>
            ))}
          </div>
        )}

        <p style={{ maxWidth: "900px", margin: "0 auto 16px", color: "#aaa", fontSize: "13px" }}>Showing {filtered.length} Vulcanic methods</p>

        {/* Methods grid */}
        <div style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px" }}>
          {filtered.map((m) => (
            <div key={m.id} style={{ background: "rgba(20,5,5,0.9)", border: "1px solid rgba(100,20,20,0.5)", borderRadius: "8px", padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(60,10,10,0.8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>
                    {m.icon}
                  </div>
                  <div>
                    <h3 style={{ fontWeight: "bold", fontSize: "14px" }}>{m.name}</h3>
                    {m.isNew && <span style={{ background: "#4ade80", color: "#000", padding: "1px 6px", borderRadius: "4px", fontSize: "10px", fontWeight: "bold" }}>NEW</span>}
                  </div>
                </div>
                <span style={{ background: typeColor(m.type), color: "white", padding: "2px 8px", borderRadius: "10px", fontSize: "11px" }}>{m.type}</span>
              </div>

              <p style={{ color: "#aaa", fontSize: "12px", lineHeight: "1.5", marginBottom: "10px" }}>
                {expandedId === m.id ? m.description : m.description.slice(0, 100) + "..."}
              </p>

              <div style={{ marginBottom: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#888", marginBottom: "4px" }}>
                  <span>Effectiveness:</span>
                  <div>{renderStars(m.effectiveness)} ({m.effectiveness})</div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#888", marginBottom: "4px" }}>
                  <span>Success Rate:</span>
                  <span style={{ color: "#4ade80" }}>{m.successRate}</span>
                </div>
              </div>

              <div style={{ marginBottom: "10px" }}>
                <p style={{ fontSize: "12px", color: "#888", marginBottom: "4px" }}>Key Features:</p>
                <ul style={{ listStyle: "none", fontSize: "12px", color: "#ccc" }}>
                  {m.features.map((f, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "center", gap: "4px" }}>• {f}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginBottom: "10px" }}>
                {m.tags.map((tag, i) => (
                  <span key={i} style={{ background: "rgba(60,10,10,0.8)", border: "1px solid rgba(100,20,20,0.5)", color: "#aaa", padding: "2px 6px", borderRadius: "4px", fontSize: "11px" }}>{tag}</span>
                ))}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#888", fontSize: "12px" }}>⬇ {m.downloads.toLocaleString()}</span>
                <span style={{ background: levelColor(m.level), color: "white", padding: "2px 8px", borderRadius: "4px", fontSize: "11px" }}>{m.level}</span>
              </div>

              <button
                onClick={() => setExpandedId(expandedId === m.id ? null : m.id)}
                style={{
                  width: "100%", marginTop: "10px",
                  background: "rgba(60,10,10,0.6)", border: "1px solid rgba(180,30,30,0.4)",
                  color: "white", padding: "8px", borderRadius: "4px", cursor: "pointer", fontSize: "12px",
                }}
              >
                View Full Tutorial
              </button>
            </div>
          ))}
        </div>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
