"use client";

import { Server, TrendingUp, AlertTriangle, Shield, BarChart3, Download } from "lucide-react";
import AssetGrid from "@/components/AssetGrid";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const riskDistribution = [
  { range: "0-20", count: 2, color: "#00BFA5" },
  { range: "21-40", count: 3, color: "#00E5FF" },
  { range: "41-60", count: 4, color: "#FFAB00" },
  { range: "61-80", count: 2, color: "#FF6B35" },
  { range: "81-100", count: 2, color: "#FF3366" },
];

const vulnByType = [
  { type: "RCE", count: 8, color: "#FF3366" },
  { type: "SQLi", count: 5, color: "#FF6B35" },
  { type: "XSS", count: 12, color: "#FFAB00" },
  { type: "IDOR", count: 3, color: "#00E5FF" },
  { type: "SSRF", count: 4, color: "#7C4DFF" },
  { type: "LFI", count: 6, color: "#FF3366" },
];

const summaryStats = [
  { label: "Total Assets", value: "247", icon: Server, color: "#00E5FF", sub: "+3 this week" },
  { label: "Critical Risk", value: "2", icon: AlertTriangle, color: "#FF3366", sub: "Requires immediate action" },
  { label: "Avg Risk Score", value: "51.4", icon: BarChart3, color: "#FFAB00", sub: "▲ 4.2 from last week" },
  { label: "Patch Coverage", value: "71%", icon: Shield, color: "#00BFA5", sub: "29% pending" },
];

export default function AssetInventory() {
  return (
    <div className="min-h-screen bg-[#0B0E14] p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "rgba(0,229,255,0.1)", border: "1px solid rgba(0,229,255,0.25)" }}>
              <Server className="w-4 h-4 text-[#00E5FF]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Asset Inventory</h1>
              <p className="text-gray-500 text-sm">Security posture grid &amp; vulnerability heatmap</p>
            </div>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {summaryStats.map(stat => (
          <div key={stat.label} className="glass-card p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: stat.color + "15", border: "1px solid " + stat.color + "30" }}>
                <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
              </div>
              <TrendingUp className="w-4 h-4 text-gray-700" />
            </div>
            <p className="text-2xl font-bold text-white font-mono">{stat.value}</p>
            <p className="text-gray-500 text-[10px] uppercase tracking-wider mt-1">{stat.label}</p>
            <p className="text-[10px] font-mono mt-1" style={{ color: stat.color, opacity: 0.7 }}>{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="glass-card p-4">
          <h3 className="text-white font-semibold text-sm mb-1">Risk Score Distribution</h3>
          <p className="text-gray-600 text-[10px] font-mono mb-4">Assets by risk bucket</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={riskDistribution} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="range" stroke="rgba(255,255,255,0.2)"
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11, fontFamily: "Fira Code" }} />
              <YAxis stroke="rgba(255,255,255,0.2)"
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11, fontFamily: "Fira Code" }} />
              <Tooltip
                contentStyle={{
                  background: "rgba(11,14,20,0.95)",
                  border: "1px solid rgba(0,229,255,0.2)",
                  borderRadius: "8px",
                  fontFamily: "Fira Code",
                  fontSize: 11,
                }}
                labelStyle={{ color: "#00E5FF" }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {riskDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-4">
          <h3 className="text-white font-semibold text-sm mb-1">Vulnerability Types</h3>
          <p className="text-gray-600 text-[10px] font-mono mb-4">Open CVEs by category</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={vulnByType} barSize={28} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
              <XAxis type="number" stroke="rgba(255,255,255,0.2)"
                tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "Fira Code" }} />
              <YAxis dataKey="type" type="category" stroke="rgba(255,255,255,0.2)"
                tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 10, fontFamily: "Fira Code" }} />
              <Tooltip
                contentStyle={{
                  background: "rgba(11,14,20,0.95)",
                  border: "1px solid rgba(0,229,255,0.2)",
                  borderRadius: "8px",
                  fontFamily: "Fira Code",
                  fontSize: 11,
                }}
                labelStyle={{ color: "#00E5FF" }}
              />
              <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                {vulnByType.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Asset Grid */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-white font-semibold">Asset Registry</h2>
          <span className="text-[10px] font-mono text-gray-500 bg-[rgba(255,255,255,0.05)] px-2 py-px rounded">
            Live · Updated 2s ago
          </span>
        </div>
        <AssetGrid />
      </div>
    </div>
  );
}
