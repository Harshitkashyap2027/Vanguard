"use client";

import { useState } from "react";

interface KillChainEvent {
  id: string;
  timestamp: string;
  technique: string;
  tool: string;
  target: string;
  status: "success" | "failed" | "in-progress";
}

interface KillChainPhase {
  id: string;
  name: string;
  icon: string;
  color: string;
  events: KillChainEvent[];
}

const killChainData: KillChainPhase[] = [
  {
    id: "recon",
    name: "Reconnaissance",
    icon: "🔍",
    color: "#7C4DFF",
    events: [
      { id: "r1", timestamp: "14:02:11", technique: "Active Scanning", tool: "nmap -sV -O", target: "10.0.0.0/24", status: "success" },
      { id: "r2", timestamp: "14:02:45", technique: "OSINT Gathering", tool: "theHarvester", target: "corp.example.com", status: "success" },
    ],
  },
  {
    id: "initial",
    name: "Initial Access",
    icon: "💥",
    color: "#FF6B35",
    events: [
      { id: "i1", timestamp: "14:05:33", technique: "Exploit Public App", tool: "log4shell payload", target: "10.0.1.10:8080", status: "success" },
      { id: "i2", timestamp: "14:05:41", technique: "Phishing Email", tool: "gophish", target: "admin@corp.example", status: "failed" },
    ],
  },
  {
    id: "execution",
    name: "Execution",
    icon: "⚡",
    color: "#FFAB00",
    events: [
      { id: "e1", timestamp: "14:06:12", technique: "Command & Scripting", tool: "/bin/bash reverse shell", target: "10.0.1.10", status: "success" },
    ],
  },
  {
    id: "privilege",
    name: "Privilege Escalation",
    icon: "🔺",
    color: "#FF3366",
    events: [
      { id: "p1", timestamp: "14:07:02", technique: "Sudo Abuse", tool: "pkexec CVE-2021-4034", target: "10.0.1.10", status: "success" },
      { id: "p2", timestamp: "14:07:19", technique: "SUID Exploitation", tool: "LinPEAS enumeration", target: "10.0.1.10", status: "in-progress" },
    ],
  },
  {
    id: "lateral",
    name: "Lateral Movement",
    icon: "↔️",
    color: "#FF3366",
    events: [
      { id: "l1", timestamp: "14:08:55", technique: "SSH Lateral Move", tool: "ssh w/ harvested keys", target: "10.0.2.5", status: "success" },
    ],
  },
  {
    id: "exfil",
    name: "Data Exfiltration",
    icon: "📤",
    color: "#FF1744",
    events: [
      { id: "x1", timestamp: "14:09:44", technique: "Data Transfer", tool: "psql COPY TO STDOUT", target: "DB-CROWN customers", status: "in-progress" },
    ],
  },
];

const statusConfig = {
  success: { color: "#00BFA5", label: "SUCCESS", bg: "rgba(0,191,165,0.1)" },
  failed: { color: "#FF6B6B", label: "BLOCKED", bg: "rgba(255,107,107,0.1)" },
  "in-progress": { color: "#FFAB00", label: "ACTIVE", bg: "rgba(255,171,0,0.1)" },
};

export default function KillChainMatrix() {
  const [selectedPhase, setSelectedPhase] = useState<string | null>(null);
  const [hoveredEvent, setHoveredEvent] = useState<string | null>(null);

  return (
    <div className="w-full">
      {/* Phase timeline headers */}
      <div className="flex gap-1 mb-4 overflow-x-auto pb-2">
        {killChainData.map((phase, index) => {
          const successCount = phase.events.filter(e => e.status === "success").length;
          const isActive = selectedPhase === phase.id;
          return (
            <button
              key={phase.id}
              onClick={() => setSelectedPhase(isActive ? null : phase.id)}
              className="flex-1 min-w-[100px] p-3 rounded-lg transition-all duration-200 text-left"
              style={{
                background: isActive ? `${phase.color}15` : "rgba(255,255,255,0.03)",
                border: `1px solid ${isActive ? phase.color + "50" : "rgba(255,255,255,0.06)"}`,
              }}
            >
              <div className="flex items-center gap-1.5 mb-2">
                <span className="text-sm">{phase.icon}</span>
                {index < killChainData.length - 1 && (
                  <div className="absolute" style={{ right: "-8px", top: "50%", transform: "translateY(-50%)" }}>
                    <span className="text-gray-600 text-xs">›</span>
                  </div>
                )}
              </div>
              <p className="text-[10px] font-bold text-white/80 mb-1 leading-tight">{phase.name}</p>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: phase.color }} />
                <span className="text-[9px] font-mono text-gray-500">{successCount}/{phase.events.length} hits</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Timeline flow */}
      <div className="relative">
        {/* Connection line */}
        <div className="absolute top-5 left-0 right-0 h-px bg-gradient-to-r from-[#7C4DFF] via-[#FFAB00] to-[#FF1744] opacity-30" />

        <div className="flex gap-2 overflow-x-auto pb-2">
          {killChainData.map((phase) => (
            <div key={phase.id} className="flex-1 min-w-[140px] space-y-2">
              {/* Phase dot */}
              <div className="flex justify-center">
                <div className="w-4 h-4 rounded-full border-2 z-10 relative"
                  style={{
                    borderColor: phase.color,
                    background: `${phase.color}20`,
                    boxShadow: `0 0 10px ${phase.color}50`,
                  }} />
              </div>

              {/* Events */}
              {phase.events.map(event => {
                const sc = statusConfig[event.status];
                const isHovered = hoveredEvent === event.id;
                return (
                  <div
                    key={event.id}
                    className="p-2.5 rounded-lg cursor-pointer transition-all duration-150"
                    style={{
                      background: isHovered ? `${phase.color}10` : "rgba(255,255,255,0.03)",
                      border: `1px solid ${isHovered ? phase.color + "30" : "rgba(255,255,255,0.06)"}`,
                    }}
                    onMouseEnter={() => setHoveredEvent(event.id)}
                    onMouseLeave={() => setHoveredEvent(null)}
                  >
                    <div className="flex items-center gap-1 mb-1.5">
                      <span className="text-[9px] px-1.5 py-px rounded font-mono font-bold"
                        style={{ color: sc.color, background: sc.bg, border: `1px solid ${sc.color}30` }}
                      >{sc.label}</span>
                    </div>
                    <p className="text-white/80 text-[10px] font-medium leading-tight mb-1">{event.technique}</p>
                    <p className="text-[#00E5FF] text-[9px] font-mono opacity-70 truncate">{event.tool}</p>
                    <p className="text-gray-600 text-[9px] font-mono mt-1">{event.timestamp}</p>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
