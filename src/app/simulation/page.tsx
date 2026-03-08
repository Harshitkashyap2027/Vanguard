"use client";

import { useState } from "react";
import { Play, Square, RefreshCw, Beaker, Target, Cpu, Zap, ChevronDown } from "lucide-react";
import dynamic from "next/dynamic";
import HackerTerminal from "@/components/HackerTerminal";

const TrainingGraph = dynamic(() => import("@/components/TrainingGraph"), { ssr: false });

const targets = [
  { id: "db-crown", label: "Crown Jewel — Customer Database", risk: "CRITICAL", ip: "10.0.2.5" },
  { id: "ldap", label: "Active Directory / LDAP Server", risk: "HIGH", ip: "10.0.5.5" },
  { id: "web01", label: "Public Web Server (WEB-01)", risk: "HIGH", ip: "10.0.1.10" },
  { id: "k8s", label: "Kubernetes Control Plane", risk: "HIGH", ip: "10.0.4.20" },
  { id: "vpn", label: "VPN Gateway", risk: "MEDIUM", ip: "10.0.6.1" },
];

const exploitTypes = [
  "CVE Exploitation", "SQL Injection", "XSS / CSRF", "Path Traversal",
  "Log4Shell", "Deserialization", "SSRF", "Privilege Escalation",
];

const startingPoints = [
  "External (Internet)", "Internal Pivot (WEB-01)", "Phishing Endpoint", "VPN Foothold",
];

interface AgentConfig {
  aggressiveness: number;
  stealthMode: boolean;
  exploits: string[];
  startingPoint: string;
  maxEpisodes: number;
  rewardShaping: number;
}

export default function SimulationStudio() {
  const [selectedTarget, setSelectedTarget] = useState(targets[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [resetSignal, setResetSignal] = useState(false);
  const [agentStatus, setAgentStatus] = useState<"idle" | "training" | "converged" | "stopped">("idle");
  const [config, setConfig] = useState<AgentConfig>({
    aggressiveness: 7,
    stealthMode: false,
    exploits: ["CVE Exploitation", "Log4Shell", "Privilege Escalation"],
    startingPoint: "External (Internet)",
    maxEpisodes: 200,
    rewardShaping: 5,
  });

  function handleStart() {
    setIsRunning(true);
    setAgentStatus("training");
  }

  function handleStop() {
    setIsRunning(false);
    setAgentStatus("stopped");
  }

  function handleReset() {
    setIsRunning(false);
    setAgentStatus("idle");
    setResetSignal(prev => !prev);
  }

  function toggleExploit(exploit: string) {
    setConfig(prev => ({
      ...prev,
      exploits: prev.exploits.includes(exploit)
        ? prev.exploits.filter(e => e !== exploit)
        : [...prev.exploits, exploit],
    }));
  }

  const statusConfig = {
    idle: { color: "#00E5FF", label: "IDLE", bg: "rgba(0,229,255,0.1)" },
    training: { color: "#FFAB00", label: "TRAINING", bg: "rgba(255,171,0,0.1)" },
    converged: { color: "#00BFA5", label: "CONVERGED", bg: "rgba(0,191,165,0.1)" },
    stopped: { color: "#FF3366", label: "STOPPED", bg: "rgba(255,51,102,0.1)" },
  };
  const sc = statusConfig[agentStatus];

  return (
    <div className="min-h-screen bg-[#0B0E14] p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(0,229,255,0.1)", border: "1px solid rgba(0,229,255,0.25)" }}>
            <Beaker className="w-4 h-4 text-[#00E5FF]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Simulation Studio</h1>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold"
            style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.color}30` }}
          >{sc.label}</span>
        </div>
        <p className="text-gray-500 text-sm ml-11">Configure and run RL-based adversarial attack simulations</p>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {/* Config Panel */}
        <div className="col-span-4 space-y-4">
          {/* Target Selector */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-[#FF3366]" />
              <h3 className="text-white font-semibold text-sm">Target Selection</h3>
            </div>
            <div className="space-y-2">
              {targets.map(target => (
                <button
                  key={target.id}
                  onClick={() => setSelectedTarget(target)}
                  className="w-full text-left p-3 rounded-lg transition-all duration-150"
                  style={selectedTarget.id === target.id ? {
                    background: "rgba(255,51,102,0.1)",
                    border: "1px solid rgba(255,51,102,0.3)",
                  } : {
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-200">{target.label}</span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-px rounded"
                      style={{
                        color: target.risk === "CRITICAL" ? "#FF3366" : target.risk === "HIGH" ? "#FFAB00" : "#00E5FF",
                        background: target.risk === "CRITICAL" ? "rgba(255,51,102,0.1)" : target.risk === "HIGH" ? "rgba(255,171,0,0.1)" : "rgba(0,229,255,0.1)",
                      }}
                    >{target.risk}</span>
                  </div>
                  <span className="text-[#00E5FF] text-[10px] font-mono opacity-70">{target.ip}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Agent Config */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="w-4 h-4 text-[#00E5FF]" />
              <h3 className="text-white font-semibold text-sm">Agent Configuration</h3>
            </div>
            <div className="space-y-4">
              {/* Aggressiveness */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <label className="text-gray-400">Aggressiveness</label>
                  <span className="font-mono font-bold" style={{
                    color: config.aggressiveness >= 8 ? "#FF3366" : config.aggressiveness >= 5 ? "#FFAB00" : "#00BFA5"
                  }}>{config.aggressiveness}/10</span>
                </div>
                <input type="range" min={1} max={10} value={config.aggressiveness}
                  onChange={e => setConfig(prev => ({ ...prev, aggressiveness: Number(e.target.value) }))}
                  className="w-full" />
                <div className="flex justify-between text-[9px] font-mono text-gray-700 mt-1">
                  <span>Passive</span><span>Moderate</span><span>Aggressive</span>
                </div>
              </div>

              {/* Reward Shaping */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <label className="text-gray-400">Reward Shaping</label>
                  <span className="text-[#00E5FF] font-mono font-bold">{config.rewardShaping}/10</span>
                </div>
                <input type="range" min={1} max={10} value={config.rewardShaping}
                  onChange={e => setConfig(prev => ({ ...prev, rewardShaping: Number(e.target.value) }))}
                  className="w-full" />
              </div>

              {/* Max Episodes */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <label className="text-gray-400">Max Episodes</label>
                  <span className="text-[#00E5FF] font-mono font-bold">{config.maxEpisodes}</span>
                </div>
                <input type="range" min={50} max={500} step={50} value={config.maxEpisodes}
                  onChange={e => setConfig(prev => ({ ...prev, maxEpisodes: Number(e.target.value) }))}
                  className="w-full" />
              </div>

              {/* Stealth Mode */}
              <div className="flex items-center justify-between">
                <label className="text-gray-400 text-xs">Stealth Mode</label>
                <button
                  onClick={() => setConfig(prev => ({ ...prev, stealthMode: !prev.stealthMode }))}
                  className="w-10 h-5 rounded-full transition-all duration-200 relative"
                  style={{ background: config.stealthMode ? "rgba(0,229,255,0.3)" : "rgba(255,255,255,0.08)" }}
                >
                  <span className="absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all duration-200"
                    style={{ left: config.stealthMode ? "calc(100% - 18px)" : "2px" }} />
                </button>
              </div>

              {/* Starting Point */}
              <div>
                <label className="text-gray-400 text-xs block mb-2">Starting Point</label>
                <div className="relative">
                  <select
                    value={config.startingPoint}
                    onChange={e => setConfig(prev => ({ ...prev, startingPoint: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg text-sm text-gray-300 appearance-none outline-none"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    {startingPoints.map(sp => (
                      <option key={sp} value={sp}>{sp}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Exploit Types */}
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-[#FFAB00]" />
              <h3 className="text-white font-semibold text-sm">Exploit Modules</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {exploitTypes.map(exploit => {
                const active = config.exploits.includes(exploit);
                return (
                  <button key={exploit} onClick={() => toggleExploit(exploit)}
                    className="px-2.5 py-1 rounded text-[10px] font-mono transition-all duration-150"
                    style={active ? {
                      background: "rgba(255,171,0,0.15)",
                      border: "1px solid rgba(255,171,0,0.4)",
                      color: "#FFAB00",
                    } : {
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.3)",
                    }}
                  >{exploit}</button>
                );
              })}
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-2">
            <button onClick={handleStart} disabled={isRunning}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-all disabled:opacity-40"
              style={{
                background: "linear-gradient(135deg, rgba(0,229,255,0.2), rgba(0,229,255,0.1))",
                border: "1px solid rgba(0,229,255,0.4)",
                color: "#00E5FF",
                boxShadow: isRunning ? "none" : "0 0 20px rgba(0,229,255,0.15)",
              }}
            >
              <Play className="w-4 h-4" /> START
            </button>
            <button onClick={handleStop} disabled={!isRunning}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm transition-all disabled:opacity-40"
              style={{
                background: "rgba(255,51,102,0.1)",
                border: "1px solid rgba(255,51,102,0.3)",
                color: "#FF3366",
              }}
            >
              <Square className="w-4 h-4" /> STOP
            </button>
            <button onClick={handleReset}
              className="px-4 py-3 rounded-lg transition-all"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right side — graph + terminal */}
        <div className="col-span-8 flex flex-col gap-4">
          {/* Training Graph */}
          <div className="glass-card p-5 flex flex-col" style={{ height: "360px" }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white font-semibold text-sm">RL Agent Training Progress</h3>
                <p className="text-gray-500 text-[10px] font-mono mt-0.5">
                  PPO Algorithm · Target: {selectedTarget.label}
                </p>
              </div>
              {isRunning && (
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-[#FFAB00] animate-pulse" />
                  <span className="text-[#FFAB00] font-mono">TRAINING</span>
                </div>
              )}
            </div>
            <div className="flex-1 min-h-0">
              <TrainingGraph isRunning={isRunning} onReset={resetSignal} />
            </div>
          </div>

          {/* Terminal */}
          <div className="glass-card overflow-hidden flex-1" style={{ minHeight: "320px" }}>
            <HackerTerminal isRunning={isRunning} />
          </div>
        </div>
      </div>
    </div>
  );
}
