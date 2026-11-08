"use client";

import React, { useState } from "react";
import { playClickSound, playHoverTickSound } from "@/lib/audio";

interface Agency {
  id: string;
  name: string;
  arabicName: string;
  focus: string;
  clientCount: number;
  qualityScore: number;
  status: "Excellent" | "Good" | "NeedsImprovement" | "Critical";
  activeIssues: number;
  hasCeoEscalation: boolean;
}

const AGENCIES: Agency[] = [
  {
    id: "sabaa",
    name: "SABAA",
    arabicName: "شركة سبعة للتسويق",
    focus: "Media Buying & Performance Campaigns",
    clientCount: 14,
    qualityScore: 96.4,
    status: "Excellent",
    activeIssues: 1,
    hasCeoEscalation: false,
  },
  {
    id: "ofuq",
    name: "OFUQ",
    arabicName: "شركة أفق للإعلام الرقمي",
    focus: "Visual Production, Video & Socials",
    clientCount: 9,
    qualityScore: 88.2,
    status: "Good",
    activeIssues: 2,
    hasCeoEscalation: false,
  },
  {
    id: "rakeeza",
    name: "RAKEEZA",
    arabicName: "شركة ركيزة للحلول الإبداعية",
    focus: "Brand Identity, UI/UX & Web Stores",
    clientCount: 6,
    qualityScore: 92.1,
    status: "Excellent",
    activeIssues: 0,
    hasCeoEscalation: false,
  },
  {
    id: "masar",
    name: "MASAR",
    arabicName: "شركة مسار للتسويق الذكي",
    focus: "SEO, AI Analytics & Competitor Audits",
    clientCount: 5,
    qualityScore: 74.8,
    status: "NeedsImprovement",
    activeIssues: 3,
    hasCeoEscalation: true,
  },
];

type UserRole = "Ceo" | "QcManager" | "QcAuditor";

interface AuditCheckpoint {
  id: string;
  title: string;
  weight: number;
  passed: boolean;
  category: "Campaign" | "Creative" | "CSAT" | "SLA";
}

const INITIAL_CHECKPOINTS: AuditCheckpoint[] = [
  { id: "c1", title: "Media Buying Budget & CPC Tracking", weight: 25, passed: true, category: "Campaign" },
  { id: "c2", title: "Brand Identity & Visual QA Review", weight: 20, passed: true, category: "Creative" },
  { id: "c3", title: "WhatsApp & Phone Response < 1 Hour", weight: 20, passed: true, category: "CSAT" },
  { id: "c4", title: "Critical Issue SLA Resolution (< 24h)", weight: 20, passed: false, category: "SLA" },
  { id: "c5", title: "Weekly Executive Report Dispatch", weight: 15, passed: true, category: "CSAT" },
];

export default function QcSystemInteractive() {
  const [selectedAgency, setSelectedAgency] = useState<Agency>(AGENCIES[0]);
  const [activeRole, setActiveRole] = useState<UserRole>("Ceo");
  const [checkpoints, setCheckpoints] = useState<AuditCheckpoint[]>(INITIAL_CHECKPOINTS);
  const [activeTab, setActiveTab] = useState<"simulator" | "backend" | "architecture">("simulator");

  // Calculate live score from weighted checklist
  const computedScore = checkpoints.reduce(
    (sum, cp) => sum + (cp.passed ? cp.weight : 0),
    0
  );

  const toggleCheckpoint = (id: string) => {
    playHoverTickSound();
    setCheckpoints((prev) =>
      prev.map((cp) => (cp.id === id ? { ...cp, passed: !cp.passed } : cp))
    );
  };

  const getTierColor = (score: number) => {
    if (score >= 90) return "#059669"; // Emerald
    if (score >= 80) return "#2563EB"; // Blue
    if (score >= 70) return "#D97706"; // Amber
    return "#DC2626"; // Red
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
      {/* Interactive Terminal Bar */}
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
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#10B981" }} />
          <span style={{ fontFamily: "monospace", fontSize: "12px", fontWeight: 700, color: "#0F172A" }}>
            QC.System Live Telemetry Simulator
          </span>
          <span style={{ fontFamily: "monospace", fontSize: "10px", color: "#64748B", backgroundColor: "#E2E8F0", padding: "1px 6px", borderRadius: "3px" }}>
            Clean Arch .NET 10 + React 19
          </span>
        </div>

        {/* View Switcher Tabs */}
        <div style={{ display: "flex", gap: "4px" }}>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setActiveTab("simulator");
            }}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              fontFamily: "monospace",
              borderRadius: "4px",
              border: activeTab === "simulator" ? "1px solid #059669" : "1px solid transparent",
              backgroundColor: activeTab === "simulator" ? "#F0FDF4" : "transparent",
              color: activeTab === "simulator" ? "#065F46" : "#475569",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Live Console
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setActiveTab("backend");
            }}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              fontFamily: "monospace",
              borderRadius: "4px",
              border: activeTab === "backend" ? "1px solid #059669" : "1px solid transparent",
              backgroundColor: activeTab === "backend" ? "#F0FDF4" : "transparent",
              color: activeTab === "backend" ? "#065F46" : "#475569",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            C# Engine Code
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              setActiveTab("architecture");
            }}
            style={{
              padding: "4px 10px",
              fontSize: "11px",
              fontFamily: "monospace",
              borderRadius: "4px",
              border: activeTab === "architecture" ? "1px solid #059669" : "1px solid transparent",
              backgroundColor: activeTab === "architecture" ? "#F0FDF4" : "transparent",
              color: activeTab === "architecture" ? "#065F46" : "#475569",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            Clean Arch Spec
          </button>
        </div>
      </div>

      {activeTab === "simulator" && (
        <div style={{ padding: "16px 20px" }}>
          {/* 1. Multi-Tenant Agency Switcher */}
          <div style={{ marginBottom: "16px" }}>
            <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#64748B", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "8px" }}>
              // Select Multi-Tenant Agency Domain (Saudi Arabia)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: "8px" }}>
              {AGENCIES.map((agency) => {
                const isSelected = selectedAgency.id === agency.id;
                return (
                  <button
                    key={agency.id}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setSelectedAgency(agency);
                    }}
                    style={{
                      padding: "8px 10px",
                      borderRadius: "6px",
                      border: isSelected ? "1.5px solid #059669" : "1px solid #E2E8F0",
                      backgroundColor: isSelected ? "#F0FDF4" : "#FFFFFF",
                      textAlign: "left",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontFamily: "monospace", fontWeight: 700, fontSize: "12px", color: isSelected ? "#065F46" : "#0F172A" }}>
                        {agency.name}
                      </span>
                      <span
                        style={{
                          fontSize: "10px",
                          fontFamily: "monospace",
                          fontWeight: 700,
                          color: getTierColor(agency.qualityScore),
                        }}
                      >
                        {agency.qualityScore}%
                      </span>
                    </div>
                    <div style={{ fontSize: "11px", color: "#64748B", marginTop: "2px" }}>
                      {agency.arabicName}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. RBAC Role Switcher & Escalation Notification */}
          <div
            style={{
              padding: "12px 14px",
              backgroundColor: "#F8FAFC",
              border: "1px solid #E2E8F0",
              borderRadius: "6px",
              marginBottom: "16px",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "11px", fontFamily: "monospace", color: "#475569", fontWeight: 600 }}>
                Active Session Role:
              </span>
              <div style={{ display: "inline-flex", borderRadius: "4px", border: "1px solid #CBD5E1", overflow: "hidden" }}>
                {(["Ceo", "QcManager", "QcAuditor"] as UserRole[]).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => {
                      playClickSound();
                      setActiveRole(role);
                    }}
                    style={{
                      padding: "3px 8px",
                      fontSize: "11px",
                      fontFamily: "monospace",
                      border: "none",
                      backgroundColor: activeRole === role ? "#0F172A" : "#FFFFFF",
                      color: activeRole === role ? "#FFFFFF" : "#475569",
                      cursor: "pointer",
                      fontWeight: 600,
                    }}
                  >
                    {role === "Ceo" ? "CEO" : role === "QcManager" ? "QC Manager" : "Auditor"}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Escalation Alert matching the selected role */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "11px",
                fontFamily: "monospace",
                color: selectedAgency.hasCeoEscalation && activeRole === "Ceo" ? "#B91C1C" : "#059669",
                backgroundColor: selectedAgency.hasCeoEscalation && activeRole === "Ceo" ? "#FEF2F2" : "#F0FDF4",
                padding: "4px 8px",
                borderRadius: "4px",
                border: selectedAgency.hasCeoEscalation && activeRole === "Ceo" ? "1px solid #FCA5A5" : "1px solid #BBF7D0",
              }}
            >
              <span style={{ fontWeight: 700 }}>
                {selectedAgency.hasCeoEscalation && activeRole === "Ceo"
                  ? "⚠ 1 Critical Issue Escalated to CEO (Approval Required)"
                  : "✓ Pipeline Operating Within Nominal Thresholds"}
              </span>
            </div>
          </div>

          {/* 3. Live 12-Axis Mathematical Scoring Inspector */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "16px",
            }}
          >
            {/* Interactive Checkpoints */}
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ fontSize: "10px", fontFamily: "monospace", color: "#64748B", textTransform: "uppercase", letterSpacing: "1px" }}>
                // Interactive Audit Checkpoints (Click to recompute)
              </div>
              {checkpoints.map((cp) => (
                <div
                  key={cp.id}
                  onClick={() => toggleCheckpoint(cp.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    border: "1px solid #E2E8F0",
                    backgroundColor: cp.passed ? "#F8FAFC" : "#FFF7ED",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <input
                      type="checkbox"
                      checked={cp.passed}
                      onChange={() => {}}
                      style={{ cursor: "pointer", accentColor: "#059669" }}
                    />
                    <span style={{ fontSize: "12px", color: cp.passed ? "#1E293B" : "#9A3412", fontWeight: 500 }}>
                      {cp.title}
                    </span>
                  </div>
                  <span style={{ fontSize: "10px", fontFamily: "monospace", color: "#64748B", fontWeight: 600 }}>
                    +{cp.weight} pts
                  </span>
                </div>
              ))}
            </div>

            {/* Score Output Card */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "20px",
                backgroundColor: "#F8FAFC",
                border: "1px solid #E2E8F0",
                borderRadius: "6px",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#64748B", textTransform: "uppercase", letterSpacing: "1px", marginBottom: "4px" }}>
                Computed IQcScoringEngine Output
              </div>
              <div
                style={{
                  fontSize: "44px",
                  fontWeight: 800,
                  fontFamily: "var(--font-display), sans-serif",
                  color: getTierColor(computedScore),
                  lineHeight: 1,
                  margin: "8px 0",
                }}
              >
                {computedScore}
                <span style={{ fontSize: "20px", color: "#94A3B8" }}>/100</span>
              </div>
              <div
                style={{
                  fontSize: "11px",
                  fontFamily: "monospace",
                  fontWeight: 700,
                  color: getTierColor(computedScore),
                  backgroundColor: "#FFFFFF",
                  padding: "3px 10px",
                  borderRadius: "12px",
                  border: `1px solid ${getTierColor(computedScore)}33`,
                }}
              >
                {computedScore >= 90
                  ? "Tier: EXCELLENT (Compliant)"
                  : computedScore >= 80
                  ? "Tier: GOOD (Operational)"
                  : computedScore >= 70
                  ? "Tier: NEEDS IMPROVEMENT"
                  : "Tier: CRITICAL RISK"}
              </div>
              <p style={{ fontSize: "11px", color: "#64748B", marginTop: "10px", lineHeight: 1.4 }}>
                Formula: Weighted checklist + CSAT WhatsApp timeline (30%) + SLA resolution decay.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "backend" && (
        <div style={{ padding: "16px 20px", backgroundColor: "#0F172A", color: "#F8FAFC" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px", borderBottom: "1px solid #334155", paddingBottom: "6px" }}>
            <span style={{ fontFamily: "monospace", fontSize: "12px", color: "#10B981" }}>
              QcSystem.Application / Services / QcScoringEngine.cs
            </span>
            <span style={{ fontFamily: "monospace", fontSize: "11px", color: "#94A3B8" }}>
              ASP.NET Core 10 C# Clean Architecture
            </span>
          </div>
          <pre style={{ margin: 0, fontFamily: "Consolas, Monaco, monospace", fontSize: "12px", lineHeight: 1.5, overflowX: "auto" }}>
{`public class QcScoringEngine : IQcScoringEngine
{
    private readonly QcDbContext _dbContext;

    public async Task<QualityScoreResult> ComputeClientScoreAsync(int clientId)
    {
        var audits = await _dbContext.QcAudits
            .Where(a => a.ClientId == clientId && a.CreatedAt >= DateTime.UtcNow.AddDays(-30))
            .ToListAsync();

        var openIssues = await _dbContext.Issues
            .Where(i => i.ClientId == clientId && i.Status != IssueStatus.Closed)
            .ToListAsync();

        // 1. Audit Checkpoint Score (40% Weight)
        double auditScore = audits.Any() ? audits.Average(a => a.CalculateWeightedAverage()) : 100.0;

        // 2. CSAT & Communication SLA (30% Weight)
        double csatScore = await ComputeCsatFactorAsync(clientId);

        // 3. Issue Severity Deductions (30% Weight)
        double issuePenalty = openIssues.Sum(i => i.Severity switch {
            IssueSeverity.Critical => 25.0,
            IssueSeverity.High     => 12.0,
            IssueSeverity.Medium   => 5.0,
            _                      => 1.0
        });

        double finalScore = Math.Clamp((auditScore * 0.40) + (csatScore * 0.30) - issuePenalty, 0, 100);
        return new QualityScoreResult(finalScore, DetermineTier(finalScore));
    }
}`}
          </pre>
        </div>
      )}

      {activeTab === "architecture" && (
        <div style={{ padding: "16px 20px", backgroundColor: "#F8FAFC" }}>
          <div style={{ fontSize: "12px", fontFamily: "monospace", color: "#0F172A", fontWeight: 700, marginBottom: "8px" }}>
            QC.System 4-Layer Clean Architecture &amp; Data Pipeline
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
            <div style={{ padding: "10px", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "4px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#059669", fontWeight: 700 }}>
                1. Domain Layer
              </div>
              <div style={{ fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                Pure business models: Company, Client, Issue, QcAudit, ClientFeedback, RiskLevel, ScoreTier. Zero external dependencies.
              </div>
            </div>
            <div style={{ padding: "10px", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "4px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#2563EB", fontWeight: 700 }}>
                2. Application Layer
              </div>
              <div style={{ fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                CQRS, ScoringEngine, EscalationService, InputSanitizer (anti-prompt-injection &amp; XSS defense), DTOs, and Interfaces.
              </div>
            </div>
            <div style={{ padding: "10px", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "4px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#7C3AED", fontWeight: 700 }}>
                3. Infrastructure Layer
              </div>
              <div style={{ fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                SQL Server via EF Core, PBKDF2-HMAC-SHA512 password hasher, JWT 512-bit auth, SignalR real-time hubs, and migrations.
              </div>
            </div>
            <div style={{ padding: "10px", backgroundColor: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "4px" }}>
              <div style={{ fontSize: "11px", fontFamily: "monospace", color: "#D97706", fontWeight: 700 }}>
                4. Presentation (Api &amp; UI)
              </div>
              <div style={{ fontSize: "11px", color: "#475569", marginTop: "4px" }}>
                ASP.NET Core 10 Web API controllers, SecurityHeadersMiddleware, React 19 + TypeScript multi-tenant agency portal.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
