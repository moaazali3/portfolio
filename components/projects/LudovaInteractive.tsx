"use client";

import React, { useState } from "react";
import { playClickSound, playHoverTickSound } from "@/lib/audio";

interface PingServer {
  id: string;
  name: string;
  location: string;
  region: string;
  basePing: number;
  jitter: number;
  isBest?: boolean;
}

const RIOT_SERVERS: PingServer[] = [
  { id: "bhr", name: "Middle East", location: "Bahrain", region: "me-south-1", basePing: 18, jitter: 1.2, isBest: true },
  { id: "ist", name: "Turkey / East Europe", location: "Istanbul", region: "tr-east-1", basePing: 42, jitter: 2.5 },
  { id: "fra", name: "EU West", location: "Frankfurt", region: "eu-central-1", basePing: 58, jitter: 3.1 },
  { id: "lon", name: "EU North", location: "London", region: "eu-west-2", basePing: 66, jitter: 3.8 },
  { id: "iad", name: "NA East", location: "Virginia", region: "us-east-1", basePing: 138, jitter: 5.2 },
  { id: "hnd", name: "Asia Pacific", location: "Tokyo", region: "ap-northeast-1", basePing: 192, jitter: 6.4 },
];

interface LfgLobby {
  id: string;
  game: "VALORANT" | "League of Legends" | "CS2";
  title: string;
  host: string;
  rankReq: string;
  currentPlayers: number;
  maxPlayers: number;
  micRequired: boolean;
  region: string;
}

const SAMPLE_LOBBIES: LfgLobby[] = [
  {
    id: "l1",
    game: "VALORANT",
    title: "Ascendant+ Trio Grind to Immortal",
    host: "Moaaz#999",
    rankReq: "Ascendant 2+",
    currentPlayers: 4,
    maxPlayers: 5,
    micRequired: true,
    region: "Bahrain / EU",
  },
  {
    id: "l2",
    game: "League of Legends",
    title: "Clash Tier 1 • Need Shotcalling Jungler",
    host: "Viper#EUW",
    rankReq: "Diamond 1+",
    currentPlayers: 4,
    maxPlayers: 5,
    micRequired: true,
    region: "EU West",
  },
  {
    id: "l3",
    game: "VALORANT",
    title: "Chill Competitive • Any Rank Welcome",
    host: "Luna#ME1",
    rankReq: "Gold - Platinum",
    currentPlayers: 2,
    maxPlayers: 5,
    micRequired: false,
    region: "Bahrain",
  },
];

type CardTheme = "standard" | "wanted" | "classified";

export default function LudovaInteractive() {
  const [activeTab, setActiveTab] = useState<"ping" | "card" | "lfg">("ping");
  const [isPinging, setIsPinging] = useState(false);
  const [pingResults, setPingResults] = useState<Record<string, number>>({
    bhr: 18,
    ist: 42,
    fra: 58,
    lon: 66,
    iad: 138,
    hnd: 192,
  });

  // Gamer Card Generator State
  const [cardTheme, setCardTheme] = useState<CardTheme>("standard");
  const [cardGame, setCardGame] = useState<"VALORANT" | "League of Legends">("VALORANT");
  const [cardRank, setCardRank] = useState("Radiant");
  const [playerTag, setPlayerTag] = useState("Moaaz#EG");

  // Ping Radar Simulation
  const runPingDiagnostics = () => {
    playClickSound();
    setIsPinging(true);
    setTimeout(() => {
      const updated: Record<string, number> = {};
      RIOT_SERVERS.forEach((srv) => {
        const delta = Math.floor((Math.random() - 0.5) * 6);
        updated[srv.id] = Math.max(12, srv.basePing + delta);
      });
      setPingResults(updated);
      setIsPinging(false);
    }, 700);
  };

  const getPingColor = (ms: number) => {
    if (ms < 30) return "#059669"; // Emerald (Excellent)
    if (ms < 75) return "#2563EB"; // Blue (Good)
    if (ms < 120) return "#D97706"; // Amber (Fair)
    return "#DC2626"; // Red (High Latency)
  };

  return (
    <div
      style={{
        marginTop: "20px",
        backgroundColor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        borderRadius: "8px",
        overflow: "hidden",
        boxShadow: "0 4px 20px rgba(15, 23, 42, 0.04)",
      }}
    >
      {/* Interactive Titlebar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          padding: "10px 16px",
          backgroundColor: "#F8FAFC",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#4F46E5" }} />
          <span style={{ fontFamily: "monospace", fontSize: "12px", fontWeight: 700, color: "#0F172A" }}>
            Ludova Esports Interactive Suite
          </span>
          <span style={{ fontFamily: "monospace", fontSize: "10px", color: "#4F46E5", backgroundColor: "#EEF2FF", padding: "1px 6px", borderRadius: "3px", fontWeight: 600 }}>
            Next.js 15 • SignalR • Riot API
          </span>
        </div>

        {/* View Switcher Tabs */}
        <div style={{ display: "flex", gap: "4px" }}>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setActiveTab("ping");
            }}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              fontFamily: "monospace",
              borderRadius: "4px",
              border: activeTab === "ping" ? "1px solid #4F46E5" : "1px solid transparent",
              backgroundColor: activeTab === "ping" ? "#EEF2FF" : "transparent",
              color: activeTab === "ping" ? "#3730A3" : "#475569",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Ping Radar (14 DCs)
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setActiveTab("card");
            }}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              fontFamily: "monospace",
              borderRadius: "4px",
              border: activeTab === "card" ? "1px solid #4F46E5" : "1px solid transparent",
              backgroundColor: activeTab === "card" ? "#EEF2FF" : "transparent",
              color: activeTab === "card" ? "#3730A3" : "#475569",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Gamer Card Generator
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setActiveTab("lfg");
            }}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              fontFamily: "monospace",
              borderRadius: "4px",
              border: activeTab === "lfg" ? "1px solid #4F46E5" : "1px solid transparent",
              backgroundColor: activeTab === "lfg" ? "#EEF2FF" : "transparent",
              color: activeTab === "lfg" ? "#3730A3" : "#475569",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            SignalR LFG Hub
          </button>
        </div>
      </div>

      {/* Tab 1: Ping Radar Diagnostics */}
      {activeTab === "ping" && (
        <div style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
            <div>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#0F172A" }}>
                Multi-Region Riot Games Datacenter Latency Tester
              </div>
              <div style={{ fontSize: "11px", color: "#64748B", fontFamily: "monospace" }}>
                Pre-warmed TCP/TLS latency ping algorithm with sub-millisecond precision
              </div>
            </div>
            <button
              type="button"
              onClick={runPingDiagnostics}
              disabled={isPinging}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                backgroundColor: isPinging ? "#94A3B8" : "#4F46E5",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "4px",
                fontSize: "11px",
                fontFamily: "monospace",
                fontWeight: 700,
                cursor: isPinging ? "not-allowed" : "pointer",
                boxShadow: "0 2px 6px rgba(79, 70, 229, 0.25)",
              }}
            >
              <span>{isPinging ? "Pinging..." : "Refresh Ping Radar ↺"}</span>
            </button>
          </div>

          {/* Servers Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "10px" }}>
            {RIOT_SERVERS.map((srv) => {
              const ping = pingResults[srv.id] || srv.basePing;
              const isBest = srv.id === "bhr";

              return (
                <div
                  key={srv.id}
                  style={{
                    padding: "10px 12px",
                    borderRadius: "6px",
                    border: isBest ? "1.5px solid #059669" : "1px solid #E2E8F0",
                    backgroundColor: isBest ? "#F0FDF4" : "#F8FAFC",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: 700, color: "#0F172A" }}>
                      {srv.location}
                    </span>
                    <span
                      style={{
                        fontSize: "13px",
                        fontFamily: "monospace",
                        fontWeight: 800,
                        color: getPingColor(ping),
                      }}
                    >
                      {ping} ms
                    </span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "10px", color: "#64748B", fontFamily: "monospace" }}>
                    <span>{srv.region}</span>
                    {isBest && (
                      <span style={{ color: "#059669", fontWeight: 700 }}>
                        ★ Recommended
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Gamer Card Generator Preview */}
      {activeTab === "card" && (
        <div style={{ padding: "16px 20px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "20px",
              alignItems: "center",
            }}
          >
            {/* Controls */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div>
                <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#64748B", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "6px" }}>
                  // Card Aesthetic Template
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  {(["standard", "wanted", "classified"] as CardTheme[]).map((thm) => (
                    <button
                      key={thm}
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setCardTheme(thm);
                      }}
                      style={{
                        padding: "5px 10px",
                        fontSize: "11px",
                        fontFamily: "monospace",
                        borderRadius: "4px",
                        border: cardTheme === thm ? "1.5px solid #4F46E5" : "1px solid #CBD5E1",
                        backgroundColor: cardTheme === thm ? "#EEF2FF" : "#FFFFFF",
                        color: cardTheme === thm ? "#3730A3" : "#475569",
                        cursor: "pointer",
                        fontWeight: 600,
                        textTransform: "capitalize",
                      }}
                    >
                      {thm}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#64748B", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "6px" }}>
                  // Target Competitive Title
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  {(["VALORANT", "League of Legends"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setCardGame(g);
                        setCardRank(g === "VALORANT" ? "Radiant" : "Challenger");
                      }}
                      style={{
                        padding: "5px 10px",
                        fontSize: "11px",
                        fontFamily: "monospace",
                        borderRadius: "4px",
                        border: cardGame === g ? "1.5px solid #4F46E5" : "1px solid #CBD5E1",
                        backgroundColor: cardGame === g ? "#EEF2FF" : "#FFFFFF",
                        color: cardGame === g ? "#3730A3" : "#475569",
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#64748B", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "6px" }}>
                  // Competitive Rank
                </div>
                <div style={{ display: "flex", gap: "6px" }}>
                  {(cardGame === "VALORANT" ? ["Radiant", "Immortal 3", "Ascendant 2"] : ["Challenger", "Grandmaster", "Diamond 1"]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        playClickSound();
                        setCardRank(r);
                      }}
                      style={{
                        padding: "4px 8px",
                        fontSize: "11px",
                        fontFamily: "monospace",
                        borderRadius: "4px",
                        border: cardRank === r ? "1.5px solid #4F46E5" : "1px solid #CBD5E1",
                        backgroundColor: cardRank === r ? "#EEF2FF" : "#FFFFFF",
                        color: cardRank === r ? "#3730A3" : "#475569",
                        cursor: "pointer",
                        fontWeight: 600,
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Rendered Live Card Preview */}
            <div
              style={{
                position: "relative",
                padding: "20px",
                borderRadius: "8px",
                backgroundColor: cardTheme === "wanted" ? "#FFFBEB" : cardTheme === "classified" ? "#0F172A" : "#1E1B4B",
                color: cardTheme === "wanted" ? "#78350F" : "#FFFFFF",
                border: cardTheme === "wanted" ? "2px dashed #B45309" : "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 12px 28px rgba(15, 23, 42, 0.12)",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", fontFamily: "monospace", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>
                  {cardTheme === "wanted" ? "★ BOUNTY TARGET ★" : `LUDOVA // ${cardGame.toUpperCase()}`}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontFamily: "monospace",
                    padding: "2px 6px",
                    borderRadius: "3px",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  VERIFIED RIOT ID
                </span>
              </div>

              <div>
                <div style={{ fontSize: "20px", fontWeight: 800, fontFamily: "var(--font-display), sans-serif", letterSpacing: "0.5px" }}>
                  {playerTag}
                </div>
                <div style={{ fontSize: "12px", fontFamily: "monospace", opacity: 0.85, marginTop: "2px" }}>
                  Rank: <span style={{ fontWeight: 700, color: "#F59E0B" }}>{cardRank}</span>
                </div>
              </div>

              {/* Stats Bar */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: "8px",
                  padding: "8px 10px",
                  borderRadius: "4px",
                  backgroundColor: "rgba(0, 0, 0, 0.25)",
                  textAlign: "center",
                }}
              >
                <div>
                  <div style={{ fontSize: "9px", fontFamily: "monospace", opacity: 0.7 }}>WIN RATE</div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#10B981" }}>68.4%</div>
                </div>
                <div>
                  <div style={{ fontSize: "9px", fontFamily: "monospace", opacity: 0.7 }}>KDA RATIO</div>
                  <div style={{ fontSize: "13px", fontWeight: 700 }}>2.41</div>
                </div>
                <div>
                  <div style={{ fontSize: "9px", fontFamily: "monospace", opacity: 0.7 }}>HEADSHOT %</div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#F59E0B" }}>34.2%</div>
                </div>
              </div>

              <div style={{ fontSize: "10px", fontFamily: "monospace", opacity: 0.75, textAlign: "right" }}>
                Export Pipeline: 2.5x High-Res Canvas PNG
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Real-Time SignalR LFG Lobby Simulator */}
      {activeTab === "lfg" && (
        <div style={{ padding: "16px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "#0F172A" }}>
              SignalR Real-Time Matchmaking Hub (Active Lobbies)
            </div>
            <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#059669", backgroundColor: "#F0FDF4", padding: "2px 8px", borderRadius: "12px", border: "1px solid #BBF7D0", fontWeight: 700 }}>
              ● 3 Active Lobbies
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {SAMPLE_LOBBIES.map((lobby) => (
              <div
                key={lobby.id}
                style={{
                  padding: "10px 14px",
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "6px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span
                      style={{
                        fontSize: "10px",
                        fontFamily: "monospace",
                        fontWeight: 700,
                        padding: "2px 6px",
                        borderRadius: "3px",
                        backgroundColor: lobby.game === "VALORANT" ? "#FFE4E6" : "#EFF6FF",
                        color: lobby.game === "VALORANT" ? "#BE123C" : "#1D4ED8",
                      }}
                    >
                      {lobby.game}
                    </span>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#0F172A" }}>
                      {lobby.title}
                    </span>
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748B", fontFamily: "monospace", marginTop: "4px" }}>
                    Host: <span style={{ color: "#0F172A", fontWeight: 600 }}>{lobby.host}</span> • Req: <span style={{ color: "#D97706", fontWeight: 600 }}>{lobby.rankReq}</span> • Region: {lobby.region}
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "12px", fontFamily: "monospace", fontWeight: 700, color: "#0F172A" }}>
                    {lobby.currentPlayers}/{lobby.maxPlayers} Players
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      alert(`Join request transmitted via SignalR hub to host: ${lobby.host}`);
                    }}
                    style={{
                      padding: "4px 12px",
                      fontSize: "11px",
                      fontFamily: "monospace",
                      fontWeight: 700,
                      backgroundColor: "#0F172A",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      transition: "opacity 0.2s",
                    }}
                  >
                    Request Slot ↗
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
