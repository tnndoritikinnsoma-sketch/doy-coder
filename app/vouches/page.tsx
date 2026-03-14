"use client";
import { useState } from "react";
import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

const VOUCHES = [
  { id: 1, name: "godYT", platform: "Streamer", text: "got 6.5k robux from xam for bringing in 30+ partnerships for DOY coder from discord and he paid instantly no waiting", category: "Partnership", date: "May 18, 2025", verified: true },
  { id: 2, name: "wolf-titan", platform: "Instagram", text: "beamed 3 accounts yesterday using DOY coder's method, made over 500$ selling them", category: "Beaming", date: "May 17, 2025", verified: true },
  { id: 3, name: "cobr", platform: "Twitter", text: "DOY coder's method is the only one that actually works, beamed a 2010 acc with tons of limiteds", category: "Beaming", date: "May 17, 2025", verified: true },
  { id: 4, name: "pulsefn", platform: "Instagram", text: "been using the cookie refresher daily, never had a single failure", category: "Cookie Refresher", date: "May 17, 2025", verified: true },
  { id: 5, name: "APEX", platform: "Twitter", text: "brought DOY coder 30+ partnerships from my discord connections and xam paid 7k robux within minutes", category: "Partnership", date: "May 17, 2025", verified: true },
  { id: 6, name: "limitedTTV835", platform: "Streamer", text: "DOY coder's beaming strategy is undetectable and works every time", category: "Beaming", date: "May 7, 2025", verified: true },
  { id: 7, name: "proYT240", platform: "Streamer", text: "earned robux through DOY coder's partnership program, xam pays instantly", category: "Partnership", date: "May 19, 2025", verified: true },
  { id: 8, name: "limitedFN460", platform: "Twitter", text: "DOY coder's cookie refresher works flawlessly every time", category: "Cookie Refresher", date: "May 1, 2025", verified: true },
  { id: 9, name: "kingTTV109", platform: "Streamer", text: "got access to a 2011 account with DOY coder's beaming technique", category: "Beaming", date: "May 5, 2025", verified: true },
  { id: 10, name: "beamIG413", platform: "Streamer", text: "made good money working with xam on partnership deals for DOY coder", category: "Partnership", date: "May 18, 2025", verified: true },
  { id: 11, name: "rareAcc22", platform: "Twitter", text: "DOY coder's method got me a 2009 account with tons of rare items", category: "Beaming", date: "Apr 28, 2025", verified: true },
  { id: 12, name: "cookiePro", platform: "Instagram", text: "the cookie refresher is a game changer, never expires anymore", category: "Cookie Refresher", date: "Apr 25, 2025", verified: false },
  { id: 13, name: "partnerKing", platform: "Streamer", text: "xam is the most reliable partner, always pays on time", category: "Partnership", date: "Apr 20, 2025", verified: true },
  { id: 14, name: "beamMaster", platform: "Twitter", text: "used DOY coder's method 10+ times, never failed once", category: "Beaming", date: "Apr 15, 2025", verified: false },
  { id: 15, name: "cookieGod", platform: "Instagram", text: "cookie refresher saved me so much time, highly recommend", category: "Cookie Refresher", date: "Apr 10, 2025", verified: true },
];

const CATEGORIES = ["All Vouches", "Beaming", "Cookie Refresher", "Partnerships"];
const PER_PAGE = 10;

export default function VouchesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Vouches");
  const [sort, setSort] = useState("Verified First");
  const [page, setPage] = useState(1);

  const filtered = VOUCHES.filter((v) => {
    const matchCat = category === "All Vouches" || v.category === category || (category === "Partnerships" && v.category === "Partnership");
    const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.text.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  }).sort((a, b) => {
    if (sort === "Verified First") return (b.verified ? 1 : 0) - (a.verified ? 1 : 0);
    if (sort === "Newest") return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sort === "Oldest") return new Date(a.date).getTime() - new Date(b.date).getTime();
    return 0;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const verifiedCount = VOUCHES.filter((v) => v.verified).length;

  const platformColor = (p: string) => {
    if (p === "Streamer") return "#9333ea";
    if (p === "Instagram") return "#ec4899";
    if (p === "Twitter") return "#3b82f6";
    return "#6b7280";
  };

  const categoryColor = (c: string) => {
    if (c === "Beaming" || c === "Partnership") return "#ef4444";
    if (c === "Cookie Refresher") return "#3b82f6";
    return "#6b7280";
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
            <span>🛡</span> DOY CODER VOUCHES <span>🛡</span>
          </h1>
          <p style={{ color: "#aaa", marginTop: "8px" }}>See what our clients are saying about DOY coder&apos;s services and partnership opportunities</p>
          <p style={{ color: "#4ade80", marginTop: "8px", fontSize: "14px" }}>✓ {verifiedCount} verified vouches ({Math.round((verifiedCount / VOUCHES.length) * 100)}% verified)</p>
        </div>

        {/* Search */}
        <div style={{ maxWidth: "800px", margin: "0 auto 16px" }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search vouches..."
            style={{
              width: "100%", background: "rgba(30,0,0,0.8)",
              border: "1px dashed rgba(255,200,0,0.4)", color: "white",
              padding: "10px 16px", borderRadius: "6px", outline: "none",
            }}
          />
        </div>

        {/* Category filters */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginBottom: "16px" }}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => { setCategory(c); setPage(1); }}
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

        {/* Sort & count */}
        <div style={{ maxWidth: "800px", margin: "0 auto 16px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px", color: "#aaa" }}>
          <span>Showing {(page - 1) * PER_PAGE + 1}-{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length} vouches ({verifiedCount} verified)</span>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span>Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              style={{ background: "rgba(30,0,0,0.8)", border: "1px solid rgba(180,30,30,0.4)", color: "white", padding: "4px 8px", borderRadius: "4px", outline: "none" }}
            >
              <option>Verified First</option>
              <option>Newest</option>
              <option>Oldest</option>
            </select>
          </div>
        </div>

        {/* Vouches grid */}
        <div style={{ maxWidth: "800px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "12px", marginBottom: "20px" }}>
          {paginated.map((v) => (
            <div key={v.id} style={{
              background: "rgba(30,5,5,0.8)", border: "1px solid rgba(100,20,20,0.5)",
              borderRadius: "8px", padding: "16px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(60,10,10,0.8)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>
                    👤
                  </div>
                  <div>
                    <span style={{ fontWeight: "600", fontSize: "14px" }}>{v.name}</span>
                    {v.verified && <span style={{ color: "#4ade80", marginLeft: "4px", fontSize: "12px" }}>✓</span>}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "4px" }}>
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i} style={{ color: "#fbbf24", fontSize: "12px" }}>{s}</span>
                  ))}
                </div>
              </div>
              <span style={{ display: "inline-block", background: platformColor(v.platform), color: "white", padding: "2px 8px", borderRadius: "10px", fontSize: "11px", marginBottom: "8px" }}>
                {v.platform}
              </span>
              <p style={{ color: "#ccc", fontSize: "13px", lineHeight: "1.5", marginBottom: "10px" }}>{v.text}</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ background: categoryColor(v.category), color: "white", padding: "2px 8px", borderRadius: "4px", fontSize: "11px" }}>
                  {v.category}
                </span>
                <span style={{ color: "#666", fontSize: "12px" }}>{v.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div style={{ display: "flex", justifyContent: "center", gap: "6px", flexWrap: "wrap" }}>
          <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1} style={{ padding: "6px 12px", background: "rgba(60,10,10,0.6)", border: "1px solid rgba(180,30,30,0.4)", color: "white", borderRadius: "4px", cursor: "pointer" }}>Previous</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button key={p} onClick={() => setPage(p)} style={{
              padding: "6px 12px", background: page === p ? "#cc0000" : "rgba(60,10,10,0.6)",
              border: "1px solid rgba(180,30,30,0.4)", color: "white", borderRadius: "4px", cursor: "pointer",
            }}>{p}</button>
          ))}
          <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages} style={{ padding: "6px 12px", background: "rgba(60,10,10,0.6)", border: "1px solid rgba(180,30,30,0.4)", color: "white", borderRadius: "4px", cursor: "pointer" }}>Next</button>
        </div>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
