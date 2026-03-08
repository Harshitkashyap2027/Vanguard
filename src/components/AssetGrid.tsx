"use client";

import { useState, useMemo } from "react";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

interface Asset {
  id: string;
  ip: string;
  hostname: string;
  os: string;
  type: string;
  riskScore: number;
  status: "online" | "offline" | "degraded";
  vulnerabilities: number;
  lastSeen: string;
  history: number[];
  owner: string;
  location: string;
}

function generateHistory(): number[] {
  return Array.from({ length: 30 }, () => Math.floor(Math.random() * 100));
}

const mockAssets: Asset[] = [
  { id: "a1", ip: "10.0.1.10", hostname: "WEB-01.corp", os: "Ubuntu 22.04", type: "Web Server", riskScore: 72, status: "online", vulnerabilities: 8, lastSeen: "2s ago", history: generateHistory(), owner: "Platform Team", location: "US-EAST-1" },
  { id: "a2", ip: "10.0.2.5", hostname: "DB-CROWN.corp", os: "Ubuntu 20.04", type: "Database", riskScore: 91, status: "online", vulnerabilities: 14, lastSeen: "1s ago", history: generateHistory(), owner: "Data Team", location: "US-EAST-1" },
  { id: "a3", ip: "10.0.1.20", hostname: "APP-01.corp", os: "CentOS 8", type: "App Server", riskScore: 35, status: "online", vulnerabilities: 3, lastSeen: "4s ago", history: generateHistory(), owner: "Platform Team", location: "US-WEST-2" },
  { id: "a4", ip: "10.0.2.6", hostname: "DB-BACKUP.corp", os: "Debian 11", type: "Database", riskScore: 28, status: "online", vulnerabilities: 2, lastSeen: "12s ago", history: generateHistory(), owner: "Data Team", location: "EU-WEST-1" },
  { id: "a5", ip: "10.0.3.101", hostname: "WS-001.corp", os: "Windows 11 Pro", type: "Workstation", riskScore: 65, status: "online", vulnerabilities: 6, lastSeen: "30s ago", history: generateHistory(), owner: "HR", location: "US-EAST-1" },
  { id: "a6", ip: "10.0.3.102", hostname: "WS-002.corp", os: "macOS Ventura", type: "Workstation", riskScore: 15, status: "online", vulnerabilities: 1, lastSeen: "2m ago", history: generateHistory(), owner: "Engineering", location: "US-EAST-1" },
  { id: "a7", ip: "10.0.0.1", hostname: "FW-CORE.corp", os: "FortiOS 7.2", type: "Firewall", riskScore: 45, status: "online", vulnerabilities: 4, lastSeen: "1s ago", history: generateHistory(), owner: "Security Team", location: "US-EAST-1" },
  { id: "a8", ip: "10.0.4.10", hostname: "CI-01.corp", os: "Ubuntu 20.04", type: "CI/CD", riskScore: 58, status: "degraded", vulnerabilities: 5, lastSeen: "5m ago", history: generateHistory(), owner: "DevOps", location: "US-WEST-2" },
  { id: "a9", ip: "10.0.4.20", hostname: "K8S-MASTER.corp", os: "Ubuntu 22.04", type: "Kubernetes", riskScore: 62, status: "online", vulnerabilities: 7, lastSeen: "3s ago", history: generateHistory(), owner: "Platform Team", location: "US-EAST-1" },
  { id: "a10", ip: "10.0.5.5", hostname: "LDAP-01.corp", os: "Windows Server 2019", type: "Directory", riskScore: 83, status: "online", vulnerabilities: 11, lastSeen: "8s ago", history: generateHistory(), owner: "IT Admin", location: "US-EAST-1" },
  { id: "a11", ip: "10.0.5.10", hostname: "SMTP-01.corp", os: "Postfix/Debian", type: "Mail Server", riskScore: 40, status: "online", vulnerabilities: 3, lastSeen: "20s ago", history: generateHistory(), owner: "IT Admin", location: "EU-WEST-1" },
  { id: "a12", ip: "10.0.6.1", hostname: "VPN-GW.corp", os: "OpenVPN/Ubuntu", type: "VPN Gateway", riskScore: 55, status: "offline", vulnerabilities: 5, lastSeen: "2h ago", history: generateHistory(), owner: "Security Team", location: "US-EAST-1" },
];

function getRiskColor(score: number): string {
  if (score >= 80) return "#FF3366";
  if (score >= 60) return "#FFAB00";
  if (score >= 40) return "#00E5FF";
  return "#00BFA5";
}

function getRiskBadge(score: number): string {
  if (score >= 80) return "risk-badge-critical";
  if (score >= 60) return "risk-badge-high";
  if (score >= 40) return "risk-badge-medium";
  return "risk-badge-low";
}

function SparkLine({ data, color }: { data: number[]; color: string }) {
  const chartData = data.map((v, i) => ({ v, i }));
  return (
    <ResponsiveContainer width={80} height={28}>
      <LineChart data={chartData}>
        <Line type="monotone" dataKey="v" stroke={color} strokeWidth={1.5} dot={false} isAnimationActive={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}

type SortField = "hostname" | "ip" | "riskScore" | "vulnerabilities" | "type";
type SortDir = "asc" | "desc";

export default function AssetGrid() {
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("riskScore");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const pageSize = 8;

  const types = useMemo(() => ["all", ...Array.from(new Set(mockAssets.map(a => a.type)))], []);

  const filtered = useMemo(() => {
    let data = mockAssets;
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(a =>
        a.hostname.toLowerCase().includes(q) ||
        a.ip.includes(q) ||
        a.os.toLowerCase().includes(q) ||
        a.type.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") data = data.filter(a => a.status === statusFilter);
    if (typeFilter !== "all") data = data.filter(a => a.type === typeFilter);
    return [...data].sort((a, b) => {
      const av = a[sortField], bv = b[sortField];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
  }, [search, sortField, sortDir, statusFilter, typeFilter]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir("desc");
    }
    setPage(1);
  }

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 opacity-30" />;
    return sortDir === "asc" ? <ArrowUp className="w-3 h-3 text-[#00E5FF]" /> : <ArrowDown className="w-3 h-3 text-[#00E5FF]" />;
  }

  const statusDot = (status: Asset["status"]) => {
    const map = { online: "status-dot-green", offline: "bg-gray-600", degraded: "status-dot-amber" };
    return map[status];
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search assets..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm text-gray-200 placeholder-gray-600 outline-none focus:ring-1 focus:ring-[rgba(0,229,255,0.3)] font-mono"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={statusFilter}
            onChange={e => { setStatusFilter(e.target.value); setPage(1); }}
            className="px-3 py-2.5 rounded-lg text-sm text-gray-300 outline-none font-mono"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <option value="all">All Status</option>
            <option value="online">Online</option>
            <option value="offline">Offline</option>
            <option value="degraded">Degraded</option>
          </select>

          <select
            value={typeFilter}
            onChange={e => { setTypeFilter(e.target.value); setPage(1); }}
            className="px-3 py-2.5 rounded-lg text-sm text-gray-300 outline-none font-mono"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {types.map(t => (
              <option key={t} value={t}>{t === "all" ? "All Types" : t}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500 font-mono">
          <span>{filtered.length} assets</span>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full data-table">
            <thead>
              <tr>
                <th className="text-left">
                  <button onClick={() => handleSort("hostname")} className="flex items-center gap-1 hover:text-[#00E5FF] transition-colors">
                    Hostname <SortIcon field="hostname" />
                  </button>
                </th>
                <th className="text-left">
                  <button onClick={() => handleSort("ip")} className="flex items-center gap-1 hover:text-[#00E5FF] transition-colors">
                    IP Address <SortIcon field="ip" />
                  </button>
                </th>
                <th className="text-left hidden md:table-cell">OS</th>
                <th className="text-left">
                  <button onClick={() => handleSort("type")} className="flex items-center gap-1 hover:text-[#00E5FF] transition-colors">
                    Type <SortIcon field="type" />
                  </button>
                </th>
                <th className="text-left">
                  <button onClick={() => handleSort("riskScore")} className="flex items-center gap-1 hover:text-[#00E5FF] transition-colors">
                    Risk <SortIcon field="riskScore" />
                  </button>
                </th>
                <th className="text-left">
                  <button onClick={() => handleSort("vulnerabilities")} className="flex items-center gap-1 hover:text-[#00E5FF] transition-colors">
                    CVEs <SortIcon field="vulnerabilities" />
                  </button>
                </th>
                <th className="text-left hidden lg:table-cell">30d Trend</th>
                <th className="text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {paged.map(asset => {
                const riskColor = getRiskColor(asset.riskScore);
                return (
                  <tr key={asset.id} className="group cursor-pointer">
                    <td>
                      <div>
                        <p className="text-white text-sm font-medium font-mono">{asset.hostname}</p>
                        <p className="text-gray-600 text-[10px]">{asset.owner} · {asset.location}</p>
                      </div>
                    </td>
                    <td>
                      <span className="text-[#00E5FF] font-mono text-sm">{asset.ip}</span>
                    </td>
                    <td className="hidden md:table-cell">
                      <span className="text-gray-400 text-xs">{asset.os}</span>
                    </td>
                    <td>
                      <span className="text-gray-300 text-xs px-2 py-0.5 rounded"
                        style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >{asset.type}</span>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className={getRiskBadge(asset.riskScore)}>{asset.riskScore}</span>
                        <div className="w-12 h-1 rounded-full bg-[rgba(255,255,255,0.08)]">
                          <div className="h-full rounded-full"
                            style={{
                              width: `${asset.riskScore}%`,
                              background: riskColor,
                              boxShadow: `0 0 4px ${riskColor}80`,
                            }} />
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="font-mono text-sm" style={{ color: asset.vulnerabilities > 8 ? "#FF3366" : asset.vulnerabilities > 4 ? "#FFAB00" : "#00BFA5" }}>
                        {asset.vulnerabilities}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell">
                      <SparkLine data={asset.history} color={riskColor} />
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <span className={`inline-block w-2 h-2 rounded-full ${statusDot(asset.status)} ${asset.status === "online" ? "animate-pulse" : ""}`} />
                        <span className="text-xs text-gray-400 capitalize">{asset.status}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[rgba(255,255,255,0.05)]">
          <span className="text-xs text-gray-500 font-mono">
            Showing {Math.min((page - 1) * pageSize + 1, filtered.length)}–{Math.min(page * pageSize, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded disabled:opacity-30 hover:text-[#00E5FF] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className="w-7 h-7 rounded text-xs font-mono transition-all"
                style={page === p ? {
                  background: "rgba(0,229,255,0.15)",
                  border: "1px solid rgba(0,229,255,0.3)",
                  color: "#00E5FF",
                } : { color: "rgba(255,255,255,0.3)" }}
              >{p}</button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded disabled:opacity-30 hover:text-[#00E5FF] transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
