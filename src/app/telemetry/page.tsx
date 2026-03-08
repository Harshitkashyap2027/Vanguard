"use client";

import { useState } from "react";
import { Activity, Shield, Code2, Terminal, AlertOctagon } from "lucide-react";
import KillChainMatrix from "@/components/KillChainMatrix";
import HackerTerminal from "@/components/HackerTerminal";

const remediations = [
  {
    id: "r1",
    attackPath: "CVE-2021-44228 -> WEB-01 -> DB-CROWN",
    severity: "CRITICAL",
    type: "Firewall Rule",
    code: "# Block outbound JNDI/LDAP callbacks\niptables -A OUTPUT -p tcp --dport 1389 -j DROP\niptables -A OUTPUT -p tcp --dport 389 -j DROP\n# JVM flag mitigation\n-Dlog4j2.formatMsgNoLookups=true",
    action: "Deploy WAF Rule + Patch Log4j to 2.17.1+",
  },
  {
    id: "r2",
    attackPath: "PKExec -> root on 10.0.1.10",
    severity: "HIGH",
    type: "Patch Command",
    code: "# Patch CVE-2021-4034 (PwnKit)\napt update && apt install -y policykit-1\n# Verify patch\ndpkg -l policykit-1 | grep 0.105-33\n# Restrict SUID on pkexec\nchmod 0755 /usr/bin/pkexec",
    action: "Apply OS patch, restrict SUID",
  },
  {
    id: "r3",
    attackPath: "SSH lateral -> DB-CROWN:5432",
    severity: "HIGH",
    type: "Network Segmentation",
    code: "# Isolate database subnet\n# AWS Security Group rule\naws ec2 authorize-security-group-ingress \\\n  --group-id sg-db-crown \\\n  --protocol tcp --port 5432 \\\n  --source-group sg-app-servers-only",
    action: "Enforce micro-segmentation for DB tier",
  },
];

const severityColor = (s: string) =>
  s === "CRITICAL" ? "#FF3366" : s === "HIGH" ? "#FFAB00" : "#00E5FF";

export default function ThreatTelemetry() {
  const [activeRemediation, setActiveRemediation] = useState<string | null>("r1");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [liveTerminal, setLiveTerminal] = useState(true);

  function copyCode(id: string, code: string) {
    navigator.clipboard.writeText(code).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  }

  return (
    <div className="min-h-screen bg-[#0B0E14] p-6">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(255,51,102,0.1)", border: "1px solid rgba(255,51,102,0.25)" }}>
            <Activity className="w-4 h-4 text-[#FF3366]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Threat Telemetry</h1>
          <div className="flex items-center gap-1.5 ml-2">
            <div className="w-2 h-2 rounded-full bg-[#FF3366] animate-pulse" style={{ boxShadow: "0 0 6px #FF3366" }} />
            <span className="text-[#FF3366] text-xs font-mono">LIVE FEED</span>
          </div>
        </div>
        <p className="text-gray-500 text-sm ml-11">Real-time attack chain visualization and AI-powered remediation</p>
      </div>

      <div className="glass-card p-5 mb-4">
        <div className="flex items-center gap-2 mb-4">
          <AlertOctagon className="w-4 h-4 text-[#FFAB00]" />
          <h2 className="text-white font-semibold">Kill-Chain Attack Matrix</h2>
          <span className="ml-auto text-[10px] font-mono text-gray-500">MITRE ATT&CK Framework v14</span>
        </div>
        <KillChainMatrix />
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-7 glass-card overflow-hidden" style={{ height: "480px" }}>
          <div className="flex items-center justify-between px-4 pt-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#00E5FF]" />
              <h3 className="text-white font-semibold text-sm">Live Agent Feed</h3>
            </div>
            <button
              onClick={() => setLiveTerminal(p => !p)}
              className="px-3 py-1 rounded text-xs font-mono transition-all"
              style={liveTerminal ? {
                background: "rgba(255,51,102,0.1)",
                border: "1px solid rgba(255,51,102,0.3)",
                color: "#FF3366",
              } : {
                background: "rgba(0,229,255,0.1)",
                border: "1px solid rgba(0,229,255,0.3)",
                color: "#00E5FF",
              }}
            >
              {liveTerminal ? "Pause" : "Resume"}
            </button>
          </div>
          <div className="h-[calc(100%-52px)]">
            <HackerTerminal isRunning={liveTerminal} />
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#00BFA5]" />
            <h3 className="text-white font-semibold text-sm">AI Remediation Engine</h3>
            <span className="ml-auto text-[10px] font-mono text-[#00BFA5] bg-[rgba(0,191,165,0.1)] px-2 py-px rounded border border-[rgba(0,191,165,0.2)]">
              AI Powered
            </span>
          </div>

          {remediations.map(rem => (
            <div
              key={rem.id}
              className="glass-card overflow-hidden cursor-pointer transition-all duration-200"
              style={activeRemediation === rem.id ? {
                border: "1px solid " + severityColor(rem.severity) + "30",
              } : {}}
              onClick={() => setActiveRemediation(activeRemediation === rem.id ? null : rem.id)}
            >
              <div className="p-3">
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-[9px] font-mono font-bold px-1.5 py-px rounded mt-0.5 shrink-0"
                    style={{
                      color: severityColor(rem.severity),
                      background: severityColor(rem.severity) + "12",
                      border: "1px solid " + severityColor(rem.severity) + "30",
                    }}
                  >{rem.severity}</span>
                  <div>
                    <p className="text-white text-xs font-medium leading-snug">{rem.attackPath}</p>
                    <p className="text-gray-500 text-[10px] mt-0.5">{rem.action}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono px-1.5 py-px rounded inline-flex items-center gap-1"
                    style={{ background: "rgba(0,229,255,0.08)", color: "#00E5FF", border: "1px solid rgba(0,229,255,0.15)" }}
                  >
                    <Code2 className="w-2.5 h-2.5" />{rem.type}
                  </span>
                  <span className="text-[9px] text-gray-600 font-mono ml-auto">
                    {activeRemediation === rem.id ? "collapse" : "expand"}
                  </span>
                </div>
              </div>
              {activeRemediation === rem.id && (
                <div className="border-t border-[rgba(255,255,255,0.05)]">
                  <div className="flex items-center justify-between px-3 py-1.5" style={{ background: "rgba(0,0,0,0.3)" }}>
                    <span className="text-[10px] font-mono text-gray-600">remediation.sh</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); copyCode(rem.id, rem.code); }}
                      className="text-[10px] font-mono transition-colors"
                      style={{ color: copiedId === rem.id ? "#00BFA5" : "rgba(0,229,255,0.6)" }}
                    >
                      {copiedId === rem.id ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-3 text-[10px] font-mono text-[#00E5FF] leading-relaxed overflow-x-auto"
                    style={{ background: "rgba(0,0,0,0.2)" }}
                  >{rem.code}</pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
