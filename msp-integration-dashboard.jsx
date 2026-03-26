import { useState, useEffect, useRef } from "react";

const PHASES = [
  { id: "m365", label: "M365 Administration", short: "M365", color: "#0078D4", light: "#EBF3FB", dark: "#004E8C" },
  { id: "migration", label: "SharePoint Migration", short: "SPO", color: "#038387", light: "#E5F3F3", dark: "#025256" },
  { id: "azure", label: "Azure Management & Audit", short: "Azure", color: "#E97132", light: "#FDF0E8", dark: "#8A3F10" },
];

const PIPELINE = {
  m365: {
    title: "M365 Administration",
    icon: "🟦",
    stages: [
      {
        id: "tenant-setup",
        name: "Tenant Discovery",
        status: "complete",
        tasks: [
          { name: "Inventory existing licenses (E3/E5/BP)", done: true },
          { name: "Map user & group structure", done: true },
          { name: "Document custom domains & DNS records", done: true },
          { name: "Audit MFA adoption rate", done: true },
        ],
        output: "Tenant Health Report",
        risk: "low",
      },
      {
        id: "identity",
        name: "Identity & Access",
        status: "complete",
        tasks: [
          { name: "Configure Entra ID (Azure AD) sync", done: true },
          { name: "Deploy Conditional Access policies", done: true },
          { name: "Enable MFA for all privileged accounts", done: true },
          { name: "Review guest access policies", done: true },
        ],
        output: "Identity Baseline",
        risk: "medium",
      },
      {
        id: "exchange",
        name: "Exchange & Teams",
        status: "in-progress",
        tasks: [
          { name: "Configure Exchange Online transport rules", done: true },
          { name: "Set up DLP policies", done: true },
          { name: "Deploy Teams governance policies", done: false },
          { name: "Configure retention labels", done: false },
        ],
        output: "Messaging Config Package",
        risk: "low",
      },
      {
        id: "intune",
        name: "Intune MDM",
        status: "pending",
        tasks: [
          { name: "Enroll endpoint devices", done: false },
          { name: "Push compliance policies", done: false },
          { name: "Configure app protection policies", done: false },
          { name: "Validate Autopilot profile", done: false },
        ],
        output: "Device Compliance Baseline",
        risk: "medium",
      },
    ],
    metrics: [
      { label: "Licensed Users", value: "847", delta: "+12" },
      { label: "MFA Enabled", value: "94%", delta: "+8%" },
      { label: "Secure Score", value: "72 / 100", delta: "+14" },
      { label: "Tickets Resolved", value: "138", delta: "+23" },
    ],
  },
  migration: {
    title: "SharePoint Migration",
    icon: "📂",
    stages: [
      {
        id: "assessment",
        name: "Pre-Migration Assessment",
        status: "complete",
        tasks: [
          { name: "Inventory source (on-prem / legacy SPO)", done: true },
          { name: "Map site collections & libraries", done: true },
          { name: "Identify customizations & workflows", done: true },
          { name: "Run ShareGate pre-scan report", done: true },
        ],
        output: "Migration Readiness Report",
        risk: "low",
      },
      {
        id: "planning",
        name: "Planning & Mapping",
        status: "complete",
        tasks: [
          { name: "Define wave schedule & cutover dates", done: true },
          { name: "Map permissions & security groups", done: true },
          { name: "Design target information architecture", done: true },
          { name: "Stakeholder sign-off on IA", done: true },
        ],
        output: "Migration Wave Plan",
        risk: "low",
      },
      {
        id: "pilot",
        name: "Pilot Migration",
        status: "in-progress",
        tasks: [
          { name: "Migrate Wave 0 (non-critical sites)", done: true },
          { name: "Validate metadata & content types", done: true },
          { name: "Permissions reconciliation check", done: false },
          { name: "User acceptance testing (UAT)", done: false },
        ],
        output: "Pilot UAT Sign-Off",
        risk: "medium",
      },
      {
        id: "full",
        name: "Full Migration Waves",
        status: "pending",
        tasks: [
          { name: "Execute Wave 1–4 (department sites)", done: false },
          { name: "Migrate OneDrive personal drives", done: false },
          { name: "Decommission source environment", done: false },
          { name: "Post-migration audit & cleanup", done: false },
        ],
        output: "Migration Completion Certificate",
        risk: "high",
      },
    ],
    metrics: [
      { label: "Sites Migrated", value: "34 / 92", delta: "+12 this week" },
      { label: "Data Moved", value: "2.1 TB", delta: "of 6.4 TB" },
      { label: "Permissions Errors", value: "7", delta: "-18 resolved" },
      { label: "Estimated Completion", value: "14 days", delta: "on track" },
    ],
  },
  azure: {
    title: "Azure Management & Audit",
    icon: "☁️",
    stages: [
      {
        id: "discovery",
        name: "Subscription Discovery",
        status: "complete",
        tasks: [
          { name: "Map all subscriptions & management groups", done: true },
          { name: "Tag resource groups by owner & env", done: true },
          { name: "Export resource inventory via CLI", done: true },
          { name: "Identify untagged / orphaned resources", done: true },
        ],
        output: "Azure Resource Inventory",
        risk: "low",
      },
      {
        id: "iam-audit",
        name: "IAM & RBAC Audit",
        status: "complete",
        tasks: [
          { name: "Review Owner / Contributor assignments", done: true },
          { name: "Identify over-privileged service principals", done: true },
          { name: "Remove stale guest & external accounts", done: true },
          { name: "Enable PIM for privileged roles", done: true },
        ],
        output: "IAM Remediation Report",
        risk: "high",
      },
      {
        id: "cost",
        name: "Cost & Resource Optimization",
        status: "in-progress",
        tasks: [
          { name: "Analyze Cost Management + Advisor recs", done: true },
          { name: "Right-size underutilized VMs", done: true },
          { name: "Delete orphaned disks & public IPs", done: false },
          { name: "Configure budget alerts & policies", done: false },
        ],
        output: "Cost Optimization Playbook",
        risk: "medium",
      },
      {
        id: "security",
        name: "Security & Compliance",
        status: "pending",
        tasks: [
          { name: "Enable Defender for Cloud (all plans)", done: false },
          { name: "Apply Azure Policy initiatives (CIS/NIST)", done: false },
          { name: "Configure diagnostic logs → Log Analytics", done: false },
          { name: "Penetration test & remediation sign-off", done: false },
        ],
        output: "Security Posture Baseline",
        risk: "high",
      },
    ],
    metrics: [
      { label: "Subscriptions", value: "6", delta: "across 2 tenants" },
      { label: "Monthly Spend", value: "$18,240", delta: "-$3,100 saved" },
      { label: "Security Score", value: "61%", delta: "+9% this sprint" },
      { label: "Orphaned Resources", value: "23", delta: "-41 cleaned" },
    ],
  },
};

const RISK_COLOR = {
  low: { bg: "#E5F3F3", text: "#025256", label: "Low Risk" },
  medium: { bg: "#FDF3DC", text: "#7A4F00", label: "Med Risk" },
  high: { bg: "#FDE8E8", text: "#8B1A1A", label: "High Risk" },
};

const STATUS_MAP = {
  complete: { label: "Complete", dot: "#038387" },
  "in-progress": { label: "In Progress", dot: "#0078D4" },
  pending: { label: "Pending", dot: "#8A8886" },
};

function ProgressBar({ pct, color }) {
  return (
    <div style={{ height: 4, background: "#E8E8E8", borderRadius: 4, overflow: "hidden" }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 4, transition: "width 0.6s ease" }} />
    </div>
  );
}

function StageCard({ stage, phaseColor }) {
  const [open, setOpen] = useState(false);
  const done = stage.tasks.filter((t) => t.done).length;
  const total = stage.tasks.length;
  const pct = Math.round((done / total) * 100);
  const s = STATUS_MAP[stage.status];
  const r = RISK_COLOR[stage.risk];

  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        border: "1px solid #E8E8E8",
        borderRadius: 10,
        padding: "14px 16px",
        background: "#fff",
        cursor: "pointer",
        transition: "box-shadow 0.2s",
        boxShadow: open ? "0 2px 12px rgba(0,0,0,0.08)" : "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
          <span style={{ fontWeight: 600, fontSize: 13, color: "#1B1B1B" }}>{stage.name}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 20, background: r.bg, color: r.text }}>{r.label}</span>
          <span style={{ fontSize: 11, color: "#605E5C" }}>{done}/{total}</span>
          <span style={{ fontSize: 11, color: "#8A8886", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>▾</span>
        </div>
      </div>
      <ProgressBar pct={pct} color={phaseColor} />
      {open && (
        <div style={{ marginTop: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 12 }}>
            {stage.tasks.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 12, color: t.done ? "#323130" : "#605E5C" }}>
                <div style={{
                  width: 14, height: 14, borderRadius: 3, flexShrink: 0, marginTop: 1,
                  background: t.done ? phaseColor : "transparent",
                  border: t.done ? `1.5px solid ${phaseColor}` : "1.5px solid #C8C6C4",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  {t.done && <span style={{ color: "#fff", fontSize: 9, lineHeight: 1 }}>✓</span>}
                </div>
                <span>{t.name}</span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, paddingTop: 10, borderTop: "1px solid #F3F2F1" }}>
            <span style={{ fontSize: 10, color: "#605E5C" }}>Output:</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: phaseColor }}>📄 {stage.output}</span>
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({ metric, color }) {
  return (
    <div style={{ background: "#F8F8F8", borderRadius: 8, padding: "12px 14px" }}>
      <div style={{ fontSize: 11, color: "#605E5C", marginBottom: 4 }}>{metric.label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, color: "#1B1B1B", lineHeight: 1.1 }}>{metric.value}</div>
      <div style={{ fontSize: 11, color, marginTop: 3 }}>{metric.delta}</div>
    </div>
  );
}

function IntegrationFlow() {
  return (
    <div style={{ padding: "16px 0", overflowX: "auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 0, minWidth: 600 }}>
        {[
          { icon: "👤", label: "Source Users\n& Data", bg: "#F3F2F1", color: "#323130" },
          { icon: "→", label: "", arrow: true },
          { icon: "🟦", label: "Entra ID\n& M365", bg: "#EBF3FB", color: "#004E8C" },
          { icon: "→", label: "", arrow: true },
          { icon: "📂", label: "SharePoint\nOnline", bg: "#E5F3F3", color: "#025256" },
          { icon: "→", label: "", arrow: true },
          { icon: "☁️", label: "Azure\nPlatform", bg: "#FDF0E8", color: "#8A3F10" },
          { icon: "→", label: "", arrow: true },
          { icon: "🔒", label: "Security &\nCompliance", bg: "#F0EBF8", color: "#4B1FBF" },
          { icon: "→", label: "", arrow: true },
          { icon: "✅", label: "Audited &\nDocumented", bg: "#E5F3E5", color: "#0B5A0B" },
        ].map((node, i) =>
          node.arrow ? (
            <div key={i} style={{ fontSize: 18, color: "#C8C6C4", padding: "0 4px", flexShrink: 0 }}>→</div>
          ) : (
            <div key={i} style={{
              background: node.bg, borderRadius: 10, padding: "10px 14px", textAlign: "center",
              minWidth: 80, flexShrink: 0
            }}>
              <div style={{ fontSize: 20 }}>{node.icon}</div>
              <div style={{ fontSize: 10, fontWeight: 600, color: node.color, whiteSpace: "pre-line", lineHeight: 1.3, marginTop: 4 }}>{node.label}</div>
            </div>
          )
        )}
      </div>
    </div>
  );
}

function OverallSummary() {
  const allStages = Object.values(PIPELINE).flatMap((p) => p.stages);
  const totalTasks = allStages.flatMap((s) => s.tasks).length;
  const doneTasks = allStages.flatMap((s) => s.tasks).filter((t) => t.done).length;
  const completeStages = allStages.filter((s) => s.status === "complete").length;
  const inProgressStages = allStages.filter((s) => s.status === "in-progress").length;
  const pct = Math.round((doneTasks / totalTasks) * 100);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
      {[
        { label: "Overall Progress", value: `${pct}%`, sub: `${doneTasks} of ${totalTasks} tasks`, color: "#0078D4" },
        { label: "Phases", value: "3", sub: "M365 · SPO · Azure", color: "#038387" },
        { label: "Stages Complete", value: `${completeStages} / ${allStages.length}`, sub: `${inProgressStages} in progress`, color: "#038387" },
        { label: "Sprint Status", value: "On Track", sub: "14 days to migration cutover", color: "#107C10" },
      ].map((m, i) => (
        <div key={i} style={{ background: "#fff", border: "1px solid #E8E8E8", borderRadius: 10, padding: "14px 16px" }}>
          <div style={{ fontSize: 11, color: "#605E5C", marginBottom: 6 }}>{m.label}</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#1B1B1B" }}>{m.value}</div>
          <div style={{ fontSize: 11, color: m.color, marginTop: 3 }}>{m.sub}</div>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  const [activePhase, setActivePhase] = useState("m365");
  const phase = PIPELINE[activePhase];
  const phaseConfig = PHASES.find((p) => p.id === activePhase);

  return (
    <div style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", background: "#F8F7F5", minHeight: "100vh", padding: "24px 20px" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#107C10" }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: "#107C10", letterSpacing: "0.06em", textTransform: "uppercase" }}>MSP Integration — Live Dashboard</span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: "#1B1B1B", margin: 0, letterSpacing: "-0.4px" }}>
          End-to-End Cloud Integration
        </h1>
        <p style={{ fontSize: 13, color: "#605E5C", marginTop: 4 }}>
          M365 Administration · SharePoint Migration · Azure Management & Audit
        </p>
      </div>

      {/* Integration Flow */}
      <div style={{ background: "#fff", border: "1px solid #E8E8E8", borderRadius: 12, padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#8A8886", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 10 }}>
          Integration Pipeline
        </div>
        <IntegrationFlow />
      </div>

      {/* Summary Cards */}
      <OverallSummary />

      {/* Phase Tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {PHASES.map((p) => {
          const ph = PIPELINE[p.id];
          const allT = ph.stages.flatMap((s) => s.tasks);
          const doneT = allT.filter((t) => t.done).length;
          const pct = Math.round((doneT / allT.length) * 100);
          const active = activePhase === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setActivePhase(p.id)}
              style={{
                flex: 1,
                padding: "12px 16px",
                borderRadius: 10,
                border: active ? `2px solid ${p.color}` : "1px solid #E8E8E8",
                background: active ? p.light : "#fff",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.2s",
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: active ? p.dark : "#323130", marginBottom: 4 }}>{p.short}</div>
              <div style={{ fontSize: 10, color: active ? p.color : "#8A8886", marginBottom: 6 }}>{p.label}</div>
              <ProgressBar pct={pct} color={p.color} />
              <div style={{ fontSize: 10, color: active ? p.color : "#8A8886", marginTop: 4 }}>{pct}% complete</div>
            </button>
          );
        })}
      </div>

      {/* Phase Detail */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16, alignItems: "start" }}>

        {/* Left: Stages */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "#8A8886", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 12 }}>
            {phase.title} — Stages
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {phase.stages.map((stage) => (
              <StageCard key={stage.id} stage={stage} phaseColor={phaseConfig.color} />
            ))}
          </div>

          {/* Handoff indicators between phases */}
          <div style={{ marginTop: 20, background: "#fff", border: "1px solid #E8E8E8", borderRadius: 10, padding: "14px 16px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#8A8886", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 12 }}>
              Cross-Phase Handoffs
            </div>
            {[
              { from: "M365 Identity Baseline", to: "SharePoint Permission Mapping", status: "complete", arrow: "→" },
              { from: "SharePoint IA Design", to: "Azure Storage Account Setup", status: "complete", arrow: "→" },
              { from: "SharePoint Migration Waves", to: "Azure Backup & DR Validation", status: "in-progress", arrow: "→" },
              { from: "Azure IAM Audit", to: "M365 Conditional Access Review", status: "pending", arrow: "↔" },
              { from: "Defender for Cloud", to: "M365 Secure Score Alignment", status: "pending", arrow: "→" },
            ].map((h, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11, marginBottom: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: STATUS_MAP[h.status].dot, flexShrink: 0 }} />
                <span style={{ color: "#605E5C", minWidth: 180 }}>{h.from}</span>
                <span style={{ color: "#C8C6C4", fontSize: 14 }}>{h.arrow}</span>
                <span style={{ color: "#323130", fontWeight: 500 }}>{h.to}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Metrics + Risks */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Metrics */}
          <div style={{ background: "#fff", border: "1px solid #E8E8E8", borderRadius: 12, padding: "16px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#8A8886", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 12 }}>
              {phase.title} Metrics
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {phase.metrics.map((m, i) => (
                <MetricCard key={i} metric={m} color={phaseConfig.color} />
              ))}
            </div>
          </div>

          {/* Risk Register */}
          <div style={{ background: "#fff", border: "1px solid #E8E8E8", borderRadius: 12, padding: "16px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#8A8886", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 12 }}>
              Risk Register
            </div>
            {[
              { risk: "Permission inheritance broken during SPO migration", sev: "high", phase: "SPO" },
              { risk: "Over-privileged Owner roles in Azure subs", sev: "high", phase: "Azure" },
              { risk: "MFA gaps for external guest accounts", sev: "medium", phase: "M365" },
              { risk: "Orphaned disks & untagged resources inflating cost", sev: "medium", phase: "Azure" },
              { risk: "Legacy workflows not documented pre-migration", sev: "low", phase: "SPO" },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 10, fontSize: 11 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", flexShrink: 0, marginTop: 3, background: r.sev === "high" ? "#D13438" : r.sev === "medium" ? "#F7630C" : "#737373" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#323130", lineHeight: 1.4 }}>{r.risk}</div>
                  <div style={{ display: "flex", gap: 4, marginTop: 3 }}>
                    <span style={{ fontSize: 9, fontWeight: 600, padding: "1px 5px", borderRadius: 3, background: r.sev === "high" ? "#FDE8E8" : r.sev === "medium" ? "#FDF3DC" : "#F3F2F1", color: r.sev === "high" ? "#8B1A1A" : r.sev === "medium" ? "#7A4F00" : "#605E5C" }}>{r.sev.toUpperCase()}</span>
                    <span style={{ fontSize: 9, padding: "1px 5px", borderRadius: 3, background: "#F3F2F1", color: "#605E5C" }}>{r.phase}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Audit Trail */}
          <div style={{ background: "#fff", border: "1px solid #E8E8E8", borderRadius: 12, padding: "16px" }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#8A8886", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: 12 }}>
              Recent Audit Log
            </div>
            {[
              { action: "IAM audit completed — 14 roles remediated", time: "2h ago", icon: "🔐", phase: "Azure" },
              { action: "Wave 0 migration validated — 8 sites clean", time: "5h ago", icon: "📂", phase: "SPO" },
              { action: "Conditional Access policy deployed to 847 users", time: "1d ago", icon: "🟦", phase: "M365" },
              { action: "Orphaned disk cleanup: 41 resources deleted", time: "1d ago", icon: "☁️", phase: "Azure" },
              { action: "MFA enforced on all admin accounts", time: "2d ago", icon: "🔒", phase: "M365" },
            ].map((a, i) => (
              <div key={i} style={{ display: "flex", gap: 8, marginBottom: 10, fontSize: 11 }}>
                <span style={{ fontSize: 14, flexShrink: 0 }}>{a.icon}</span>
                <div>
                  <div style={{ color: "#323130", lineHeight: 1.4 }}>{a.action}</div>
                  <div style={{ color: "#8A8886", marginTop: 2 }}>{a.time} · {a.phase}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
