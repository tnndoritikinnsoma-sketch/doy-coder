"use client";
import { useState } from "react";

export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);

  const toggle = () => setPlaying(!playing);

  return (
    <button
      onClick={toggle}
      title={playing ? "Pause music" : "Play music"}
      style={{
        position: "fixed",
        bottom: "60px",
        right: "16px",
        zIndex: 1000,
        background: "rgba(30,0,0,0.8)",
        border: "1px solid rgba(180,30,30,0.5)",
        borderRadius: "50%",
        width: "36px",
        height: "36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        color: "white",
        fontSize: "16px",
      }}
    >
      {playing ? "⏸" : "▶"}
    </button>
  );
}
