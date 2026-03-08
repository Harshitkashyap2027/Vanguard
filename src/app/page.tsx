"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Activity, AlertTriangle, Shield, Zap, Server, Eye, Clock } from "lucide-react";

const NetworkTopology = dynamic(() => import("@/components/NetworkTopology"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 rounded-full border-2 border-[#00E5FF] border-t-transparent animate-spin mx-auto mb-4" />
        <p className="text-[#00E5FF] font-mono text-sm">Loading 3D Topology...</p>
      </div>
    </div>
  ),
});

const stats = [
  { label: "Active Threats", value: "3", sub: "+1 since 14:00", icon: AlertTriangle, color: "#FF3366", trend: "up" },
  { label: "Nodes Monitored", value: "247", sub: "8 critical", icon: Server, color: "#00E5FF", trend: "stable" },
  { label: "Attack Surface", value: "18.4%", sub: "▲ 2.1%", icon: Shield, color: "#FFAB00", trend: "up" },
  { label: "MTTD", value: "4m 12s", sub: "↓ 30s faster", icon: Eye, color: "#00BFA5", trend: "down" },
];

export default function WarRoom() {
  const [activeTab, setActiveTab] = useState("topology");

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#0B0E14]">
      {/* Top HUD bar */}
      <div className="flex-shrink-0 flex items-center gap-4 px-6 py-3 border-b border-[rgba(0,229,255,0.08)]"
        style={{ background: "rgba(11,14,20,0.98)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FF3366] animate-pulse" style={{ boxShadow: "0 0 8px #FF3366" }} />
          <span className="text-[#FF3366] text-xs font-mono font-bold">THREAT ACTIVE</span>
        </div>
        <div className="h-4 w-px bg-[rgba(255,255,255,0.1)]" />
        <div className="flex items-center gap-2">
          <Zap className="w-3.5 h-3.5 text-[#FFAB00]" />
          <span className="text-gray-400 text-xs font-mono">Attack in progress — DB-CROWN targeted</span>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-gray-500">
            <Clock className="w-3 h-3" />
            <span id="clock" suppressHydrationWarning>
              {typeof window !== "undefined" ? new Date().toLocaleTimeString() : "00:00:00"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-[#00BFA5]" />
            <span className="text-[#00BFA5] text-[10px] font-mono">ALL SYSTEMS NOMINAL</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="flex-shrink-0 grid grid-cols-4 gap-3 px-6 py-3">
        {stats.map((s) => (
          <div key={s.label} className="glass-card p-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: `${s.color}15`, border: `1px solid ${s.color}30` }}>
              <s.icon className="w-4 h-4" style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-white font-bold text-xl font-mono leading-none">{s.value}</p>
              <p className="text-gray-500 text-[10px] mt-0.5 uppercase tracking-wider">{s.label}</p>
              <p className="text-[10px] font-mono mt-0.5" style={{ color: s.color, opacity: 0.7 }}>{s.sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="flex-1 px-6 pb-6 min-h-0 flex gap-4">
        {/* 3D Topology */}
        <div className="flex-1 glass-card overflow-hidden relative">
          {/* Tabs */}
          <div className="absolute top-3 left-3 z-10 flex gap-1">
            {["topology", "map"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className="px-3 py-1.5 rounded text-xs font-mono transition-all"
                style={activeTab === tab ? {
                  background: "rgba(0,229,255,0.15)",
                  border: "1px solid rgba(0,229,255,0.3)",
                  color: "#00E5FF",
                } : {
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.4)",
                }}
              >{tab.toUpperCase()}</button>
            ))}
          </div>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 z-10 glass-card p-3 text-[10px] font-mono space-y-1.5">
            {[
              { color: "#00E5FF", label: "Server / Endpoint" },
              { color: "#7C4DFF", label: "Database" },
              { color: "#00BFA5", label: "Firewall" },
              { color: "#FFAB00", label: "Warning" },
              { color: "#FF3366", label: "Critical / Attacker" },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
                <span className="text-gray-400">{label}</span>
              </div>
            ))}
          </div>

          {/* Interaction hint */}
          <div className="absolute top-3 right-3 z-10 text-[10px] font-mono text-gray-600">
            Drag to orbit · Scroll to zoom · Click node for details
          </div>

          <NetworkTopology />
        </div>

        {/* Side panel */}
        <div className="w-64 flex flex-col gap-3">
          {/* Active incidents */}
          <div className="glass-card-crimson p-4 flex-1">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-[#FF3366]" />
              <h3 className="text-[#FF3366] text-sm font-bold tracking-wide">Active Incidents</h3>
              <span className="ml-auto text-[10px] font-mono bg-[rgba(255,51,102,0.15)] text-[#FF3366] px-1.5 rounded">3</span>
            </div>
            <div className="space-y-2">
              {[
                { id: "INC-001", title: "APT Attack Chain", target: "DB-CROWN", severity: "CRITICAL", time: "14:02" },
                { id: "INC-002", title: "Priv Escalation", target: "WEB-01", severity: "HIGH", time: "14:07" },
                { id: "INC-003", title: "Port Scan Detected", target: "10.0.0.0/24", severity: "MED", time: "14:01" },
              ].map(inc => (
                <div key={inc.id} className="p-2.5 rounded-lg cursor-pointer hover:bg-[rgba(255,51,102,0.06)] transition-colors"
                  style={{ background: "rgba(255,51,102,0.04)", border: "1px solid rgba(255,51,102,0.12)" }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-mono text-gray-600">{inc.id}</span>
                    <span className="text-[9px] font-mono font-bold px-1 rounded"
                      style={{
                        color: inc.severity === "CRITICAL" ? "#FF3366" : inc.severity === "HIGH" ? "#FFAB00" : "#00E5FF",
                        background: inc.severity === "CRITICAL" ? "rgba(255,51,102,0.1)" : inc.severity === "HIGH" ? "rgba(255,171,0,0.1)" : "rgba(0,229,255,0.1)",
                      }}
                    >{inc.severity}</span>
                  </div>
                  <p className="text-white text-xs font-medium">{inc.title}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-[#00E5FF] text-[9px] font-mono">{inc.target}</span>
                    <span className="text-gray-600 text-[9px] font-mono">{inc.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Network health */}
          <div className="glass-card p-4">
            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-3">Network Health</h3>
            <div className="space-y-3">
              {[
                { label: "Firewall Coverage", value: 94, color: "#00BFA5" },
                { label: "Patch Compliance", value: 71, color: "#FFAB00" },
                { label: "Encryption", value: 88, color: "#00E5FF" },
                { label: "MFA Adoption", value: 63, color: "#FFAB00" },
              ].map(({ label, value, color }) => (
                <div key={label}>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-gray-500">{label}</span>
                    <span className="font-mono font-bold" style={{ color }}>{value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.06)]">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${value}%`, background: color, boxShadow: `0 0 6px ${color}50` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
