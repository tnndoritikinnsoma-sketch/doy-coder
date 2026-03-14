"use client";
import { useState, useRef } from "react";
import Link from "next/link";
import Starfield from "@/components/Starfield";
import MusicPlayer from "@/components/MusicPlayer";
import BuiltWith from "@/components/BuiltWith";

interface Webhook {
  id: string;
  url: string;
}

interface EmbedData {
  enabled: boolean;
  title: string;
  description: string;
  color: string;
  authorName: string;
  authorIconUrl: string;
  footerText: string;
  footerIconUrl: string;
  imageUrl: string;
  thumbnailUrl: string;
  fields: { name: string; value: string; inline: boolean }[];
  timestamp: boolean;
  url: string;
}

interface LogEntry {
  time: string;
  type: "success" | "error" | "info";
  message: string;
}

export default function WebhookSpammerPage() {
  const [webhooks, setWebhooks] = useState<Webhook[]>([]);
  const [message, setMessage] = useState("");
  const [username, setUsername] = useState("Webhook Spammer");
  const [avatarUrl, setAvatarUrl] = useState("https://i.imgur.com/4M34hi2.png");
  const [tts, setTts] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [showTTS, setShowTTS] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [sending, setSending] = useState(false);
  const [uploadedMedia, setUploadedMedia] = useState<{ name: string; url: string; type: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [embed, setEmbed] = useState<EmbedData>({
    enabled: false,
    title: "",
    description: "",
    color: "#ff0000",
    authorName: "",
    authorIconUrl: "",
    footerText: "",
    footerIconUrl: "",
    imageUrl: "",
    thumbnailUrl: "",
    fields: [],
    timestamp: false,
    url: "",
  });

  const addLog = (type: "success" | "error" | "info", msg: string) => {
    const now = new Date();
    const time = now.toLocaleTimeString();
    setLogs((prev) => [{ time, type, message: msg }, ...prev.slice(0, 49)]);
  };

  const handleAddWebhook = () => {
    const url = prompt("Enter webhook URL:");
    if (url && url.includes("discord.com/api/webhooks")) {
      setWebhooks((prev) => [...prev, { id: Date.now().toString(), url }]);
      addLog("info", `Webhook added: ${url.slice(0, 40)}...`);
    } else if (url) {
      addLog("error", "Invalid webhook URL");
    }
  };

  const handleClearAll = () => {
    setWebhooks([]);
    addLog("info", "All webhooks cleared");
  };

  const handleViewList = () => {
    if (webhooks.length === 0) {
      alert("No webhooks added yet.");
    } else {
      alert(webhooks.map((w, i) => `${i + 1}. ${w.url}`).join("\n"));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedMedia({ name: file.name, url, type: file.type });
    addLog("info", `Media uploaded: ${file.name}`);
  };

  const handleSend = async () => {
    if (webhooks.length === 0) {
      addLog("error", "No webhooks added");
      return;
    }
    if (!message.trim() && !embed.enabled) {
      addLog("error", "Message or embed is required");
      return;
    }
    setSending(true);
    addLog("info", `Sending to ${webhooks.length} webhook(s)...`);

    for (const wh of webhooks) {
      try {
        const payload: Record<string, unknown> = {
          content: message || undefined,
          username: username || undefined,
          avatar_url: avatarUrl || undefined,
          tts,
        };

        if (embed.enabled) {
          const embedObj: Record<string, unknown> = {};
          if (embed.title) embedObj.title = embed.title;
          if (embed.description) embedObj.description = embed.description;
          if (embed.color) embedObj.color = parseInt(embed.color.replace("#", ""), 16);
          if (embed.url) embedObj.url = embed.url;
          if (embed.authorName) embedObj.author = { name: embed.authorName, icon_url: embed.authorIconUrl || undefined };
          if (embed.footerText) embedObj.footer = { text: embed.footerText, icon_url: embed.footerIconUrl || undefined };
          if (embed.imageUrl) embedObj.image = { url: embed.imageUrl };
          if (embed.thumbnailUrl) embedObj.thumbnail = { url: embed.thumbnailUrl };
          if (embed.fields.length > 0) embedObj.fields = embed.fields;
          if (embed.timestamp) embedObj.timestamp = new Date().toISOString();
          payload.embeds = [embedObj];
        }

        const res = await fetch(wh.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (res.ok || res.status === 204) {
          addLog("success", `✓ Sent to ${wh.url.slice(0, 40)}...`);
        } else {
          addLog("error", `✗ Failed (${res.status}) for ${wh.url.slice(0, 40)}...`);
        }
      } catch {
        addLog("error", `✗ Network error for ${wh.url.slice(0, 40)}...`);
      }
    }
    setSending(false);
  };

  const handleCopyMessage = () => {
    const payload = {
      content: message,
      username,
      avatar_url: avatarUrl,
      tts,
      embeds: embed.enabled ? [embed] : [],
    };
    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    addLog("info", "Message payload copied to clipboard");
  };

  const addEmbedField = () => {
    setEmbed((prev) => ({
      ...prev,
      fields: [...prev.fields, { name: "Field Name", value: "Field Value", inline: false }],
    }));
  };

  const removeEmbedField = (index: number) => {
    setEmbed((prev) => ({
      ...prev,
      fields: prev.fields.filter((_, i) => i !== index),
    }));
  };

  const updateEmbedField = (index: number, key: "name" | "value" | "inline", value: string | boolean) => {
    setEmbed((prev) => ({
      ...prev,
      fields: prev.fields.map((f, i) => i === index ? { ...f, [key]: value } : f),
    }));
  };

  // Preview: build Discord-like message preview
  const previewColor = embed.color || "#ff0000";

  return (
    <div style={{ minHeight: "100vh", background: "#0a0000", color: "white", position: "relative" }}>
      <Starfield />
      <div style={{ position: "relative", zIndex: 1, padding: "20px" }}>
        {/* Back button */}
        <Link href="/" style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          background: "rgba(20,0,0,0.8)", border: "1px solid rgba(180,30,30,0.5)",
          color: "white", padding: "8px 16px", borderRadius: "6px", textDecoration: "none", fontSize: "14px",
          marginBottom: "20px",
        }}>
          ← Go Home
        </Link>

        <h1 style={{ textAlign: "center", fontSize: "clamp(22px, 4vw, 36px)", fontWeight: "bold", marginBottom: "20px", color: "#ff9999" }}>
          DOY coder Webhook Spammer
        </h1>

        {/* Referral buttons */}
        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap", marginBottom: "16px" }}>
          <button style={{ background: "#cc0000", color: "white", padding: "8px 16px", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "600", fontSize: "13px" }}>
            🔗 Create Referral Link
          </button>
          <button style={{ background: "rgba(60,10,10,0.8)", color: "white", padding: "8px 16px", borderRadius: "6px", border: "1px solid rgba(180,30,30,0.4)", cursor: "pointer", fontSize: "13px" }}>
            ❓ What is a referral link?
          </button>
        </div>

        {/* Webhook controls */}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginBottom: "16px" }}>
          <button onClick={handleAddWebhook} style={{ background: "#cc0000", color: "white", padding: "8px 14px", borderRadius: "6px", border: "none", cursor: "pointer", fontSize: "13px", display: "flex", alignItems: "center", gap: "4px" }}>
            + Add Webhook
          </button>
          <button onClick={handleClearAll} style={{ background: "rgba(60,10,10,0.8)", color: "white", padding: "8px 14px", borderRadius: "6px", border: "1px dashed rgba(255,200,0,0.4)", cursor: "pointer", fontSize: "13px", display: "flex", alignItems: "center", gap: "4px" }}>
            🗑 Clear All
          </button>
          <button onClick={handleViewList} style={{ background: "rgba(60,10,10,0.8)", color: "white", padding: "8px 14px", borderRadius: "6px", border: "1px dashed rgba(255,200,0,0.4)", cursor: "pointer", fontSize: "13px", display: "flex", alignItems: "center", gap: "4px" }}>
            ≡ View List
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            style={{ background: "rgba(60,10,10,0.8)", color: "white", padding: "8px 14px", borderRadius: "6px", border: "1px dashed rgba(255,200,0,0.4)", cursor: "pointer", fontSize: "13px", display: "flex", alignItems: "center", gap: "4px" }}
          >
            ⬆ Import Webhooks
          </button>
        </div>

        {/* Main layout: left panel + right preview */}
        <div style={{ display: "flex", gap: "20px", maxWidth: "1200px", margin: "0 auto", alignItems: "flex-start", flexWrap: "wrap" }}>
          {/* Left: main form */}
          <div style={{ flex: "1 1 480px", minWidth: "300px" }}>
            {/* Upload media area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              style={{
                background: "rgba(30,5,5,0.8)", border: "2px dashed rgba(255,100,0,0.4)",
                borderRadius: "8px", padding: "24px", textAlign: "center", marginBottom: "12px",
                cursor: "pointer", transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,150,0,0.7)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,100,0,0.4)")}
            >
              <div style={{ fontSize: "28px", marginBottom: "8px" }}>⬆</div>
              {uploadedMedia ? (
                <div>
                  <p style={{ color: "#4ade80", fontSize: "14px" }}>✓ {uploadedMedia.name}</p>
                  {uploadedMedia.type.startsWith("image/") && (
                    <img src={uploadedMedia.url} alt="preview" style={{ maxWidth: "200px", maxHeight: "120px", marginTop: "8px", borderRadius: "4px" }} />
                  )}
                  {uploadedMedia.type.startsWith("video/") && (
                    <video src={uploadedMedia.url} style={{ maxWidth: "200px", maxHeight: "120px", marginTop: "8px", borderRadius: "4px" }} controls />
                  )}
                </div>
              ) : (
                <p style={{ color: "#aaa", fontSize: "14px" }}>Upload : img &amp; video</p>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              onChange={handleFileUpload}
              style={{ display: "none" }}
            />

            {/* Webhook list */}
            <div style={{ background: "rgba(30,5,5,0.8)", border: "1px solid rgba(100,20,20,0.4)", borderRadius: "8px", padding: "12px", marginBottom: "12px", minHeight: "50px" }}>
              {webhooks.length === 0 ? (
                <p style={{ color: "#666", textAlign: "center", fontSize: "13px" }}>No webhooks added yet.</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {webhooks.map((wh) => (
                    <div key={wh.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(50,10,10,0.6)", padding: "6px 10px", borderRadius: "4px", fontSize: "12px" }}>
                      <span style={{ color: "#aaa", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "85%" }}>{wh.url}</span>
                      <button onClick={() => setWebhooks((prev) => prev.filter((w) => w.id !== wh.id))} style={{ background: "none", border: "none", color: "#ff4444", cursor: "pointer", fontSize: "14px" }}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Message content */}
            <div style={{ background: "rgba(30,5,5,0.8)", border: "1px solid rgba(100,20,20,0.4)", borderRadius: "8px", padding: "16px", marginBottom: "12px" }}>
              <label style={{ fontSize: "13px", color: "#aaa", display: "block", marginBottom: "8px" }}>Message Content</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter your message here..."
                style={{
                  width: "100%", height: "100px",
                  background: "rgba(20,0,0,0.8)",
                  border: "1px dashed rgba(0,100,255,0.4)",
                  color: "white", padding: "10px", borderRadius: "4px",
                  outline: "none", resize: "vertical", fontSize: "13px",
                }}
              />

              {/* Username & Avatar */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginTop: "10px" }}>
                <div>
                  <label style={{ fontSize: "12px", color: "#888", display: "block", marginBottom: "4px" }}>Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={{ width: "100%", background: "rgba(20,0,0,0.8)", border: "1px dashed rgba(255,200,0,0.4)", color: "white", padding: "8px 10px", borderRadius: "4px", outline: "none", fontSize: "13px" }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "#888", display: "block", marginBottom: "4px" }}>Avatar URL</label>
                  <input
                    type="text"
                    value={avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    style={{ width: "100%", background: "rgba(20,0,0,0.8)", border: "1px dashed rgba(255,200,0,0.4)", color: "white", padding: "8px 10px", borderRadius: "4px", outline: "none", fontSize: "13px" }}
                  />
                </div>
              </div>

              {/* Tabs: Advanced / Embed / TTS */}
              <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                <button
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  style={{
                    padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontSize: "12px",
                    background: showAdvanced ? "rgba(100,10,10,0.9)" : "rgba(40,5,5,0.8)",
                    border: "1px solid rgba(180,30,30,0.4)", color: "white",
                    display: "flex", alignItems: "center", gap: "4px",
                  }}
                >
                  ⚙ Advanced
                </button>
                <button
                  onClick={() => { setShowEmbed(!showEmbed); setEmbed((prev) => ({ ...prev, enabled: !showEmbed })); }}
                  style={{
                    padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontSize: "12px",
                    background: showEmbed ? "#cc0000" : "rgba(40,5,5,0.8)",
                    border: "1px solid rgba(180,30,30,0.4)", color: "white",
                    display: "flex", alignItems: "center", gap: "4px",
                  }}
                >
                  💬 Embed
                </button>
                <button
                  onClick={() => { setShowTTS(!showTTS); setTts(!tts); }}
                  style={{
                    padding: "6px 12px", borderRadius: "4px", cursor: "pointer", fontSize: "12px",
                    background: showTTS ? "rgba(100,10,10,0.9)" : "rgba(40,5,5,0.8)",
                    border: "1px solid rgba(180,30,30,0.4)", color: "white",
                    display: "flex", alignItems: "center", gap: "4px",
                  }}
                >
                  🔊 TTS
                </button>
              </div>

              {/* Advanced panel */}
              {showAdvanced && (
                <div style={{ marginTop: "12px", padding: "12px", background: "rgba(20,0,0,0.6)", borderRadius: "6px", border: "1px solid rgba(100,20,20,0.4)" }}>
                  <h4 style={{ fontSize: "13px", color: "#ff9999", marginBottom: "10px" }}>Advanced Settings</h4>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                    <div>
                      <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Delay (ms)</label>
                      <input type="number" defaultValue={0} style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }} />
                    </div>
                    <div>
                      <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Repeat Count</label>
                      <input type="number" defaultValue={1} min={1} style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Embed panel */}
              {showEmbed && (
                <div style={{ marginTop: "12px", padding: "12px", background: "rgba(20,0,0,0.6)", borderRadius: "6px", border: "1px solid rgba(100,20,20,0.4)" }}>
                  <h4 style={{ fontSize: "13px", color: "#ff9999", marginBottom: "10px" }}>Embed Settings</h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {/* Color */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <label style={{ fontSize: "11px", color: "#888", width: "100px" }}>Embed Color</label>
                      <input
                        type="color"
                        value={embed.color}
                        onChange={(e) => setEmbed((prev) => ({ ...prev, color: e.target.value }))}
                        style={{ width: "40px", height: "28px", border: "none", background: "none", cursor: "pointer" }}
                      />
                      <span style={{ fontSize: "11px", color: "#aaa" }}>{embed.color}</span>
                    </div>

                    {/* Title */}
                    <div>
                      <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Title</label>
                      <input
                        type="text"
                        value={embed.title}
                        onChange={(e) => setEmbed((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Embed title..."
                        style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                      />
                    </div>

                    {/* Title URL */}
                    <div>
                      <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Title URL</label>
                      <input
                        type="text"
                        value={embed.url}
                        onChange={(e) => setEmbed((prev) => ({ ...prev, url: e.target.value }))}
                        placeholder="https://..."
                        style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Description</label>
                      <textarea
                        value={embed.description}
                        onChange={(e) => setEmbed((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Embed description..."
                        style={{ width: "100%", height: "60px", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px", resize: "vertical" }}
                      />
                    </div>

                    {/* Author */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                      <div>
                        <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Author Name</label>
                        <input
                          type="text"
                          value={embed.authorName}
                          onChange={(e) => setEmbed((prev) => ({ ...prev, authorName: e.target.value }))}
                          placeholder="Author name..."
                          style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Author Icon URL</label>
                        <input
                          type="text"
                          value={embed.authorIconUrl}
                          onChange={(e) => setEmbed((prev) => ({ ...prev, authorIconUrl: e.target.value }))}
                          placeholder="https://..."
                          style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                        />
                      </div>
                    </div>

                    {/* Footer */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                      <div>
                        <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Footer Text</label>
                        <input
                          type="text"
                          value={embed.footerText}
                          onChange={(e) => setEmbed((prev) => ({ ...prev, footerText: e.target.value }))}
                          placeholder="Footer text..."
                          style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Footer Icon URL</label>
                        <input
                          type="text"
                          value={embed.footerIconUrl}
                          onChange={(e) => setEmbed((prev) => ({ ...prev, footerIconUrl: e.target.value }))}
                          placeholder="https://..."
                          style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                        />
                      </div>
                    </div>

                    {/* Images */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
                      <div>
                        <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Image URL</label>
                        <input
                          type="text"
                          value={embed.imageUrl}
                          onChange={(e) => setEmbed((prev) => ({ ...prev, imageUrl: e.target.value }))}
                          placeholder="https://..."
                          style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                        />
                      </div>
                      <div>
                        <label style={{ fontSize: "11px", color: "#888", display: "block", marginBottom: "3px" }}>Thumbnail URL</label>
                        <input
                          type="text"
                          value={embed.thumbnailUrl}
                          onChange={(e) => setEmbed((prev) => ({ ...prev, thumbnailUrl: e.target.value }))}
                          placeholder="https://..."
                          style={{ width: "100%", background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "6px 8px", borderRadius: "4px", outline: "none", fontSize: "12px" }}
                        />
                      </div>
                    </div>

                    {/* Timestamp */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <input
                        type="checkbox"
                        id="timestamp"
                        checked={embed.timestamp}
                        onChange={(e) => setEmbed((prev) => ({ ...prev, timestamp: e.target.checked }))}
                        style={{ cursor: "pointer" }}
                      />
                      <label htmlFor="timestamp" style={{ fontSize: "11px", color: "#888", cursor: "pointer" }}>Include Timestamp</label>
                    </div>

                    {/* Fields */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                        <label style={{ fontSize: "11px", color: "#888" }}>Fields ({embed.fields.length}/25)</label>
                        <button
                          onClick={addEmbedField}
                          disabled={embed.fields.length >= 25}
                          style={{ background: "rgba(60,10,10,0.8)", border: "1px solid rgba(180,30,30,0.4)", color: "white", padding: "3px 8px", borderRadius: "4px", cursor: "pointer", fontSize: "11px" }}
                        >
                          + Add Field
                        </button>
                      </div>
                      {embed.fields.map((field, i) => (
                        <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto auto", gap: "4px", marginBottom: "4px", alignItems: "center" }}>
                          <input
                            type="text"
                            value={field.name}
                            onChange={(e) => updateEmbedField(i, "name", e.target.value)}
                            placeholder="Name"
                            style={{ background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "4px 6px", borderRadius: "4px", outline: "none", fontSize: "11px" }}
                          />
                          <input
                            type="text"
                            value={field.value}
                            onChange={(e) => updateEmbedField(i, "value", e.target.value)}
                            placeholder="Value"
                            style={{ background: "rgba(30,0,0,0.8)", border: "1px solid rgba(100,20,20,0.4)", color: "white", padding: "4px 6px", borderRadius: "4px", outline: "none", fontSize: "11px" }}
                          />
                          <label style={{ fontSize: "10px", color: "#888", display: "flex", alignItems: "center", gap: "2px", cursor: "pointer" }}>
                            <input type="checkbox" checked={field.inline} onChange={(e) => updateEmbedField(i, "inline", e.target.checked)} />
                            inline
                          </label>
                          <button onClick={() => removeEmbedField(i)} style={{ background: "none", border: "none", color: "#ff4444", cursor: "pointer", fontSize: "14px" }}>✕</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TTS panel */}
              {showTTS && (
                <div style={{ marginTop: "12px", padding: "10px", background: "rgba(20,0,0,0.6)", borderRadius: "6px", border: "1px solid rgba(100,20,20,0.4)" }}>
                  <p style={{ fontSize: "12px", color: "#4ade80" }}>✓ TTS (Text-to-Speech) enabled — message will be read aloud in Discord</p>
                </div>
              )}
            </div>

            {/* Send / Copy buttons */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <button
                onClick={handleSend}
                disabled={sending}
                style={{
                  background: sending ? "rgba(60,10,10,0.5)" : "rgba(60,10,10,0.9)",
                  border: "1px dashed rgba(255,200,0,0.5)", color: "white",
                  padding: "12px", borderRadius: "6px", cursor: sending ? "not-allowed" : "pointer",
                  fontWeight: "600", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                }}
              >
                ➤ {sending ? "Sending..." : "Send Messages"}
              </button>
              <button
                onClick={handleCopyMessage}
                style={{
                  background: "rgba(0,80,200,0.6)", border: "none", color: "white",
                  padding: "12px", borderRadius: "6px", cursor: "pointer",
                  fontWeight: "600", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
                }}
              >
                📋 Copy Message
              </button>
            </div>
          </div>

          {/* Right: Preview + Logs */}
          <div style={{ flex: "1 1 340px", minWidth: "280px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Discord Preview */}
            <div style={{ background: "rgba(20,5,5,0.9)", border: "1px solid rgba(100,20,20,0.5)", borderRadius: "8px", padding: "16px" }}>
              <h3 style={{ fontSize: "13px", color: "#ff9999", marginBottom: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                📨 Message Preview
              </h3>
              {/* Discord-like message */}
              <div style={{ background: "#36393f", borderRadius: "8px", padding: "12px", fontFamily: "'Whitney', 'Helvetica Neue', sans-serif" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  {/* Avatar */}
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", overflow: "hidden", flexShrink: 0, background: "#5865f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={avatarUrl} alt="avatar" style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                    ) : (
                      <span style={{ fontSize: "18px" }}>🤖</span>
                    )}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {/* Username + BOT badge */}
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px" }}>
                      <span style={{ color: "#fff", fontWeight: "600", fontSize: "14px" }}>{username || "Webhook Spammer"}</span>
                      <span style={{ background: "#5865f2", color: "white", fontSize: "9px", padding: "1px 4px", borderRadius: "3px", fontWeight: "600" }}>BOT</span>
                      <span style={{ color: "#72767d", fontSize: "11px" }}>Today at {new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                    </div>
                    {/* Message text */}
                    {message && (
                      <p style={{ color: "#dcddde", fontSize: "14px", lineHeight: "1.4", marginBottom: "6px", wordBreak: "break-word" }}>{message}</p>
                    )}
                    {tts && <p style={{ color: "#fbbf24", fontSize: "11px", marginBottom: "6px" }}>🔊 TTS</p>}
                    {/* Uploaded media preview */}
                    {uploadedMedia && uploadedMedia.type.startsWith("image/") && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={uploadedMedia.url} alt="uploaded" style={{ maxWidth: "300px", maxHeight: "200px", borderRadius: "4px", marginBottom: "6px" }} />
                    )}
                    {uploadedMedia && uploadedMedia.type.startsWith("video/") && (
                      <video src={uploadedMedia.url} style={{ maxWidth: "300px", maxHeight: "200px", borderRadius: "4px", marginBottom: "6px" }} controls />
                    )}
                    {/* Embed preview */}
                    {embed.enabled && (
                      <div style={{
                        borderLeft: `4px solid ${previewColor}`,
                        background: "#2f3136",
                        borderRadius: "4px",
                        padding: "10px 12px",
                        maxWidth: "400px",
                      }}>
                        {embed.authorName && (
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "6px" }}>
                            {embed.authorIconUrl && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={embed.authorIconUrl} alt="author" style={{ width: "20px", height: "20px", borderRadius: "50%" }} />
                            )}
                            <span style={{ color: "#dcddde", fontSize: "12px", fontWeight: "600" }}>{embed.authorName}</span>
                          </div>
                        )}
                        {embed.title && (
                          <p style={{ color: embed.url ? "#00b0f4" : "#fff", fontWeight: "600", fontSize: "14px", marginBottom: "4px" }}>
                            {embed.url ? <a href={embed.url} style={{ color: "#00b0f4", textDecoration: "none" }}>{embed.title}</a> : embed.title}
                          </p>
                        )}
                        {embed.description && (
                          <p style={{ color: "#dcddde", fontSize: "13px", lineHeight: "1.4", marginBottom: "6px", whiteSpace: "pre-wrap" }}>{embed.description}</p>
                        )}
                        {embed.fields.length > 0 && (
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: "6px", marginBottom: "6px" }}>
                            {embed.fields.map((f, i) => (
                              <div key={i} style={{ gridColumn: f.inline ? "span 1" : "1 / -1" }}>
                                <p style={{ color: "#fff", fontWeight: "600", fontSize: "12px" }}>{f.name}</p>
                                <p style={{ color: "#dcddde", fontSize: "12px" }}>{f.value}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        {embed.imageUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={embed.imageUrl} alt="embed" style={{ maxWidth: "100%", borderRadius: "4px", marginBottom: "6px" }} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        )}
                        {embed.thumbnailUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={embed.thumbnailUrl} alt="thumbnail" style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "4px", float: "right", marginLeft: "8px" }} onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                        )}
                        {(embed.footerText || embed.timestamp) && (
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "6px" }}>
                            {embed.footerIconUrl && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={embed.footerIconUrl} alt="footer" style={{ width: "16px", height: "16px", borderRadius: "50%" }} />
                            )}
                            <span style={{ color: "#72767d", fontSize: "11px" }}>
                              {embed.footerText}
                              {embed.footerText && embed.timestamp && " • "}
                              {embed.timestamp && new Date().toLocaleString()}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                    {!message && !embed.enabled && !uploadedMedia && (
                      <p style={{ color: "#72767d", fontSize: "13px", fontStyle: "italic" }}>No message content yet...</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Logs panel */}
            <div style={{ background: "rgba(20,5,5,0.9)", border: "1px solid rgba(100,20,20,0.5)", borderRadius: "8px", padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <h3 style={{ fontSize: "13px", color: "#ff9999", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  📋 Activity Log
                </h3>
                <button
                  onClick={() => setLogs([])}
                  style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: "11px" }}
                >
                  Clear
                </button>
              </div>
              <div style={{ maxHeight: "200px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
                {logs.length === 0 ? (
                  <p style={{ color: "#666", fontSize: "12px", textAlign: "center" }}>No activity yet...</p>
                ) : (
                  logs.map((log, i) => (
                    <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start", fontSize: "12px" }}>
                      <span style={{ color: "#666", flexShrink: 0 }}>{log.time}</span>
                      <span style={{
                        color: log.type === "success" ? "#4ade80" : log.type === "error" ? "#ff4444" : "#aaa",
                        wordBreak: "break-all",
                      }}>
                        {log.message}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <MusicPlayer />
      <BuiltWith />
    </div>
  );
}
