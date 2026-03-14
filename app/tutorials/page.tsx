"use client";
import { useState } from "react";
import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

const TUTORIALS = [
  {
    id: 1,
    title: "Main Tutorial",
    description: "Complete guide to beaming with all the essential techniques and methods.",
    duration: "15:32",
    views: "45.2K",
    rating: 4.9,
    category: "Beaming",
    featured: true,
    thumbnail: "https://i.imgur.com/4M34hi2.png",
    url: "#",
  },
  {
    id: 2,
    title: "How to Use Cookies",
    description: "Learn how to effectively use cookies for beaming and account access.",
    duration: "08:45",
    views: "32.1K",
    rating: 4.8,
    category: "Cookies",
    featured: true,
    thumbnail: "https://i.imgur.com/4M34hi2.png",
    url: "#",
    hasCookieEditor: true,
  },
  {
    id: 3,
    title: "Make sure you aren't dualhooked!",
    description: "Follow this guide to fully ensure your beams stay yours!",
    duration: "12:18",
    views: "31.7K",
    rating: 4.7,
    category: "Beaming",
    featured: false,
    label: "SECURITY",
    thumbnail: null,
    url: "#",
  },
  {
    id: 4,
    title: "How to create Webhooks",
    description: "Follow this guide to learn how to make a Webhook!",
    duration: "16:42",
    views: "28.3K",
    rating: 4.8,
    category: "Beaming",
    featured: false,
    label: "TUTORIAL",
    thumbnail: null,
    url: "#",
  },
];

const CATEGORIES = ["All", "Beaming", "Cookies"];

export default function TutorialsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = TUTORIALS.filter((t) => {
    const matchCat = category === "All" || t.category === category;
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const featured = filtered.filter((t) => t.featured);
  const additional = filtered.filter((t) => !t.featured);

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
            <span>🛡</span> DOY coder Tutorials <span>🛡</span>
          </h1>
        </div>

        {/* Search */}
        <div style={{ maxWidth: "800px", margin: "0 auto 16px" }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tutorials..."
            style={{
              width: "100%", background: "rgba(30,0,0,0.8)",
              border: "1px dashed rgba(255,200,0,0.4)", color: "white",
              padding: "10px 16px", borderRadius: "6px", outline: "none",
            }}
          />
        </div>

        {/* Category filters */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "24px" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              style={{
                padding: "6px 14px", borderRadius: "20px", cursor: "pointer", fontSize: "13px",
                background: category === c ? "#cc0000" : "rgba(60,10,10,0.6)",
                border: "1px solid rgba(180,30,30,0.4)", color: "white",
              }}
            >
              {c}
            </button>
          ))}
        </div>

        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {featured.length > 0 && (
            <>
              <h2 style={{ color: "#fbbf24", fontSize: "18px", fontWeight: "bold", marginBottom: "16px" }}>Featured Tutorials</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: "16px", marginBottom: "32px" }}>
                {featured.map((t) => (
                  <a key={t.id} href={t.url} style={{ textDecoration: "none", color: "white" }}>
                    <div style={{ background: "rgba(20,5,5,0.9)", borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(100,20,20,0.5)" }}>
                      <div style={{ position: "relative", height: "200px", background: "rgba(40,10,10,0.8)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ background: "#cc0000", color: "white", padding: "3px 8px", borderRadius: "4px", fontSize: "11px", position: "absolute", top: "8px", left: "8px" }}>FEATURED</span>
                        <span style={{ fontSize: "48px" }}>🎬</span>
                        <span style={{ position: "absolute", bottom: "8px", right: "8px", background: "rgba(0,0,0,0.7)", padding: "2px 6px", borderRadius: "4px", fontSize: "12px" }}>⏱ {t.duration}</span>
                      </div>
                      <div style={{ padding: "16px" }}>
                        <h3 style={{ fontWeight: "bold", marginBottom: "8px" }}>{t.title}</h3>
                        <p style={{ color: "#aaa", fontSize: "13px", marginBottom: "10px" }}>{t.description}</p>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "#888" }}>
                          <span>👁 {t.views} views</span>
                          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            {renderStars(t.rating)}
                            <span>({t.rating})</span>
                          </div>
                        </div>
                        {t.hasCookieEditor && (
                          <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer" style={{
                            display: "inline-block", marginTop: "8px", background: "#4ade80", color: "#000",
                            padding: "4px 10px", borderRadius: "4px", fontSize: "12px", textDecoration: "none", fontWeight: "600",
                          }}>
                            Get Cookie Editor
                          </a>
                        )}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}

          {additional.length > 0 && (
            <>
              <h2 style={{ color: "#aaa", fontSize: "18px", fontWeight: "bold", marginBottom: "16px" }}>Additional Tutorials</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: "16px" }}>
                {additional.map((t) => (
                  <a key={t.id} href={t.url} style={{ textDecoration: "none", color: "white" }}>
                    <div style={{ background: "rgba(20,5,5,0.9)", borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(100,20,20,0.5)" }}>
                      <div style={{ position: "relative", height: "180px", background: t.label === "SECURITY" ? "linear-gradient(135deg, #cc0000, #660000)" : "linear-gradient(135deg, #4444cc, #222266)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {t.label && <span style={{ background: t.label === "SECURITY" ? "#cc0000" : "#4444cc", color: "white", padding: "3px 8px", borderRadius: "4px", fontSize: "11px", position: "absolute", top: "8px", left: "8px" }}>{t.label}</span>}
                        <span style={{ fontSize: "48px" }}>{t.label === "SECURITY" ? "🛡" : "🔗"}</span>
                        <span style={{ position: "absolute", bottom: "8px", right: "8px", background: "rgba(0,0,0,0.7)", padding: "2px 6px", borderRadius: "4px", fontSize: "12px" }}>⏱ {t.duration}</span>
                      </div>
                      <div style={{ padding: "16px" }}>
                        <h3 style={{ fontWeight: "bold", marginBottom: "8px" }}>{t.title}</h3>
                        <p style={{ color: "#aaa", fontSize: "13px", marginBottom: "10px" }}>{t.description}</p>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "#888" }}>
                          <span>👁 {t.views} views</span>
                          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            {renderStars(t.rating)}
                            <span>({t.rating})</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
