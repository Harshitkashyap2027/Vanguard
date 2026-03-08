"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Network, Beaker, Activity, Server, Settings, ChevronRight, Zap } from "lucide-react";

const navItems = [
  { href: "/", label: "War Room", icon: Network, description: "Topology Dashboard" },
  { href: "/simulation", label: "Simulation Studio", icon: Beaker, description: "AI Playground" },
  { href: "/telemetry", label: "Threat Telemetry", icon: Activity, description: "Activity Feed" },
  { href: "/assets", label: "Asset Inventory", icon: Server, description: "Posture Grid" },
  { href: "/settings", label: "Deployment", icon: Settings, description: "Integration Hub" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-50 flex flex-col"
      style={{
        background: "rgba(11, 14, 20, 0.95)",
        borderRight: "1px solid rgba(0, 229, 255, 0.1)",
        backdropFilter: "blur(20px)",
      }}
    >
      {/* Logo */}
      <div className="p-6 border-b border-[rgba(0,229,255,0.1)]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.2), rgba(0,229,255,0.05))",
                border: "1px solid rgba(0,229,255,0.4)",
                boxShadow: "0 0 20px rgba(0,229,255,0.2)",
              }}
            >
              <Shield className="w-5 h-5 text-[#00E5FF]" />
            </div>
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#00E5FF] animate-pulse"
              style={{ boxShadow: "0 0 6px #00E5FF" }} />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-none tracking-wide">VANGUARD</h1>
            <p className="text-[#00E5FF] text-[10px] font-mono tracking-[0.2em] mt-0.5 opacity-80">SOC PLATFORM</p>
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <div className="px-4 py-3 mx-4 mt-4 rounded-lg"
        style={{
          background: "rgba(0, 191, 165, 0.08)",
          border: "1px solid rgba(0, 191, 165, 0.2)",
        }}
      >
        <div className="flex items-center gap-2">
          <Zap className="w-3 h-3 text-[#00BFA5]" />
          <span className="text-[#00BFA5] text-xs font-mono">SYSTEM ONLINE</span>
          <div className="ml-auto flex gap-1">
            {[1, 2, 3].map(i => (
              <div key={i} className="w-1 h-3 rounded-sm bg-[#00BFA5] opacity-60"
                style={{ animationDelay: `${i * 0.2}s`, animation: "pulse 1.5s ease-in-out infinite" }} />
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto">
        <p className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.2em] px-3 mb-3">Navigation</p>
        {navItems.map(({ href, label, icon: Icon, description }) => {
          const isActive = pathname === href;
          return (
            <Link key={href} href={href}>
              <div
                className="flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 group cursor-pointer relative"
                style={isActive ? {
                  background: "rgba(0, 229, 255, 0.1)",
                  border: "1px solid rgba(0, 229, 255, 0.25)",
                  boxShadow: "0 0 15px rgba(0, 229, 255, 0.1)",
                } : {
                  border: "1px solid transparent",
                }}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-r"
                    style={{ background: "#00E5FF", boxShadow: "0 0 8px #00E5FF" }} />
                )}
                <div className={`w-8 h-8 rounded-md flex items-center justify-center transition-all duration-200 ${
                  isActive ? "bg-[rgba(0,229,255,0.15)]" : "bg-[rgba(255,255,255,0.04)] group-hover:bg-[rgba(0,229,255,0.08)]"
                }`}>
                  <Icon className={`w-4 h-4 transition-colors duration-200 ${
                    isActive ? "text-[#00E5FF]" : "text-gray-500 group-hover:text-[#00E5FF]"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium transition-colors duration-200 ${
                    isActive ? "text-[#00E5FF]" : "text-gray-400 group-hover:text-gray-200"
                  }`}>{label}</p>
                  <p className="text-[10px] text-gray-600 font-mono truncate">{description}</p>
                </div>
                {isActive && <ChevronRight className="w-3 h-3 text-[#00E5FF] opacity-70" />}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Threat Level */}
      <div className="px-4 py-3 mx-4 mb-3 rounded-lg"
        style={{
          background: "rgba(255, 51, 102, 0.06)",
          border: "1px solid rgba(255, 51, 102, 0.2)",
        }}
      >
        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2">Threat Level</p>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 flex-1">
            {[1, 2, 3, 4, 5, 6, 7].map(i => (
              <div key={i} className={`h-2 flex-1 rounded-sm ${i <= 5 ? "bg-[#FF3366]" : "bg-[rgba(255,51,102,0.2)]"}`}
                style={i <= 5 ? { boxShadow: "0 0 4px rgba(255,51,102,0.5)" } : {}} />
            ))}
          </div>
          <span className="text-[#FF3366] text-xs font-mono font-bold">HIGH</span>
        </div>
      </div>

      {/* Footer */}
      <div className="px-4 pb-4 border-t border-[rgba(255,255,255,0.05)] pt-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
            style={{ background: "linear-gradient(135deg, #00E5FF, #00BFA5)" }}
          >HK</div>
          <div>
            <p className="text-xs text-gray-300 font-medium">Harshit Kashyap</p>
            <p className="text-[10px] text-gray-600 font-mono">Security Engineer</p>
          </div>
        </div>
        <p className="text-[9px] text-gray-700 font-mono mt-2 text-center">
          Made by Harshit Kashyap © 2024
        </p>
      </div>
    </aside>
  );
}
