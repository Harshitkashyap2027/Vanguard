"use client";

import { useState } from "react";
import { Settings, Cloud, Key, Webhook, Download, CheckCircle, XCircle, AlertCircle, Link, RefreshCw } from "lucide-react";

interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  status: "connected" | "disconnected" | "error";
  lastSync?: string;
  logo: string;
}

const integrations: Integration[] = [
  { id: "splunk", name: "Splunk SIEM", description: "Enterprise security information & event management", category: "SIEM", status: "connected", lastSync: "2 min ago", logo: "S" },
  { id: "crowdstrike", name: "CrowdStrike Falcon", description: "Endpoint detection and response platform", category: "EDR", status: "connected", lastSync: "30 sec ago", logo: "CS" },
  { id: "elastic", name: "Elastic Security", description: "SIEM built on Elasticsearch", category: "SIEM", status: "error", lastSync: "5 min ago", logo: "E" },
  { id: "aws", name: "AWS Security Hub", description: "Cloud security posture management", category: "Cloud", status: "connected", lastSync: "1 min ago", logo: "AWS" },
  { id: "azure", name: "Azure Sentinel", description: "Microsoft cloud-native SIEM", category: "SIEM", status: "disconnected", logo: "AZ" },
  { id: "pagerduty", name: "PagerDuty", description: "Incident management & alerting", category: "Alerting", status: "connected", lastSync: "5 sec ago", logo: "PD" },
];

const statusConfig = {
  connected: { color: "#00BFA5", icon: CheckCircle, label: "Connected" },
  disconnected: { color: "#6B7280", icon: XCircle, label: "Disconnected" },
  error: { color: "#FF3366", icon: AlertCircle, label: "Auth Error" },
};

interface WebhookConfig {
  url: string;
  secret: string;
  events: string[];
}

export default function DeploymentSettings() {
  const [activeTab, setActiveTab] = useState("integrations");
  const [awsKey, setAwsKey] = useState("AKIA••••••••••••XXXX");
  const [awsSecret, setAwsSecret] = useState("••••••••••••••••••••••••••••••••••••••••");
  const [azureClientId, setAzureClientId] = useState("");
  const [azureTenantId, setAzureTenantId] = useState("");
  const [webhookConfig, setWebhookConfig] = useState<WebhookConfig>({
    url: "https://hooks.example.com/vanguard/events",
    secret: "whsec_••••••••••••••••••",
    events: ["threat.detected", "incident.created", "asset.compromised"],
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const webhookEvents = [
    "threat.detected", "incident.created", "incident.resolved",
    "asset.compromised", "asset.patched", "simulation.completed", "report.generated",
  ];

  function handleSave() {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 1200);
  }

  function handleExportReport() {
    const reportData = {
      generated: new Date().toISOString(),
      platform: "Vanguard SOC",
      summary: {
        totalAssets: 247,
        criticalRisk: 2,
        activeIncidents: 3,
        avgRiskScore: 51.4,
      },
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "vanguard-executive-report.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  const tabs = [
    { id: "integrations", label: "Integrations" },
    { id: "credentials", label: "Credentials" },
    { id: "webhooks", label: "Webhooks" },
    { id: "reports", label: "Reports" },
  ];

  return (
    <div className="min-h-screen bg-[#0B0E14] p-6">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "rgba(0,229,255,0.1)", border: "1px solid rgba(0,229,255,0.25)" }}>
            <Settings className="w-4 h-4 text-[#00E5FF]" />
          </div>
          <h1 className="text-2xl font-bold text-white">Deployment &amp; Integration</h1>
        </div>
        <p className="text-gray-500 text-sm ml-11">API keys, webhooks, and third-party integrations</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 p-1 rounded-lg w-fit"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className="px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"
            style={activeTab === tab.id ? {
              background: "rgba(0,229,255,0.12)",
              border: "1px solid rgba(0,229,255,0.25)",
              color: "#00E5FF",
            } : {
              color: "rgba(255,255,255,0.4)",
              border: "1px solid transparent",
            }}
          >{tab.label}</button>
        ))}
      </div>

      {/* Integrations Tab */}
      {activeTab === "integrations" && (
        <div className="grid grid-cols-3 gap-4">
          {integrations.map(integration => {
            const sc = statusConfig[integration.status];
            const StatusIcon = sc.icon;
            return (
              <div key={integration.id} className="glass-card p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white"
                      style={{ background: "linear-gradient(135deg, rgba(0,229,255,0.2), rgba(0,229,255,0.05))", border: "1px solid rgba(0,229,255,0.2)" }}
                    >{integration.logo}</div>
                    <div>
                      <p className="text-white font-semibold text-sm">{integration.name}</p>
                      <span className="text-[9px] font-mono px-1.5 py-px rounded"
                        style={{ background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.08)" }}
                      >{integration.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <StatusIcon className="w-3.5 h-3.5" style={{ color: sc.color }} />
                    <span className="text-[10px] font-mono" style={{ color: sc.color }}>{sc.label}</span>
                  </div>
                </div>

                <p className="text-gray-500 text-xs leading-relaxed">{integration.description}</p>

                {integration.lastSync && (
                  <p className="text-gray-700 text-[10px] font-mono">Last sync: {integration.lastSync}</p>
                )}

                <div className="flex gap-2 mt-auto">
                  {integration.status === "connected" ? (
                    <>
                      <button className="flex-1 py-2 rounded-lg text-xs font-mono transition-all"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)" }}
                      >Configure</button>
                      <button className="px-3 py-2 rounded-lg text-xs font-mono transition-all hover:text-[#00E5FF]"
                        style={{ background: "rgba(0,229,255,0.06)", border: "1px solid rgba(0,229,255,0.15)", color: "rgba(0,229,255,0.6)" }}
                      ><RefreshCw className="w-3.5 h-3.5" /></button>
                    </>
                  ) : (
                    <button className="flex-1 py-2 rounded-lg text-xs font-mono btn-primary">
                      <Link className="w-3 h-3 inline mr-1" />Connect
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Credentials Tab */}
      {activeTab === "credentials" && (
        <div className="max-w-2xl space-y-5">
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Cloud className="w-4 h-4 text-[#FFAB00]" />
              <h3 className="text-white font-semibold">AWS Credentials</h3>
              <span className="text-[9px] font-mono px-1.5 py-px rounded ml-auto"
                style={{ background: "rgba(0,191,165,0.1)", color: "#00BFA5", border: "1px solid rgba(0,191,165,0.2)" }}
              >ACTIVE</span>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider block mb-2">Access Key ID</label>
                <input type="text" value={awsKey} onChange={e => setAwsKey(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg text-sm font-mono text-[#00E5FF] outline-none focus:ring-1 focus:ring-[rgba(0,229,255,0.3)]"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider block mb-2">Secret Access Key</label>
                <input type="password" value={awsSecret} onChange={e => setAwsSecret(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg text-sm font-mono text-gray-400 outline-none focus:ring-1 focus:ring-[rgba(0,229,255,0.3)]"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
            </div>
          </div>

          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Cloud className="w-4 h-4 text-[#00E5FF]" />
              <h3 className="text-white font-semibold">Azure Credentials</h3>
              <span className="text-[9px] font-mono px-1.5 py-px rounded ml-auto"
                style={{ background: "rgba(107,114,128,0.1)", color: "#6B7280", border: "1px solid rgba(107,114,128,0.2)" }}
              >NOT CONFIGURED</span>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider block mb-2">Client ID</label>
                <input type="text" value={azureClientId} onChange={e => setAzureClientId(e.target.value)}
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  className="w-full px-3 py-2.5 rounded-lg text-sm font-mono text-gray-300 placeholder-gray-700 outline-none focus:ring-1 focus:ring-[rgba(0,229,255,0.3)]"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider block mb-2">Tenant ID</label>
                <input type="text" value={azureTenantId} onChange={e => setAzureTenantId(e.target.value)}
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  className="w-full px-3 py-2.5 rounded-lg text-sm font-mono text-gray-300 placeholder-gray-700 outline-none focus:ring-1 focus:ring-[rgba(0,229,255,0.3)]"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
            </div>
          </div>

          <button onClick={handleSave}
            className="btn-primary px-6 py-3 flex items-center gap-2 font-semibold"
          >
            {saving ? (
              <><RefreshCw className="w-4 h-4 animate-spin" /> Saving...</>
            ) : saved ? (
              <><CheckCircle className="w-4 h-4" /> Saved!</>
            ) : (
              <><Key className="w-4 h-4" /> Save Credentials</>
            )}
          </button>
        </div>
      )}

      {/* Webhooks Tab */}
      {activeTab === "webhooks" && (
        <div className="max-w-2xl space-y-5">
          <div className="glass-card p-5">
            <div className="flex items-center gap-2 mb-4">
              <Webhook className="w-4 h-4 text-[#7C4DFF]" />
              <h3 className="text-white font-semibold">Outbound Webhook</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider block mb-2">Endpoint URL</label>
                <input type="url" value={webhookConfig.url}
                  onChange={e => setWebhookConfig(prev => ({ ...prev, url: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg text-sm font-mono text-[#00E5FF] outline-none focus:ring-1 focus:ring-[rgba(0,229,255,0.3)]"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider block mb-2">Signing Secret</label>
                <input type="password" value={webhookConfig.secret}
                  onChange={e => setWebhookConfig(prev => ({ ...prev, secret: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-lg text-sm font-mono text-gray-400 outline-none focus:ring-1 focus:ring-[rgba(0,229,255,0.3)]"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </div>
              <div>
                <label className="text-gray-500 text-xs uppercase tracking-wider block mb-3">Event Subscriptions</label>
                <div className="flex flex-wrap gap-2">
                  {webhookEvents.map(event => {
                    const active = webhookConfig.events.includes(event);
                    return (
                      <button key={event}
                        onClick={() => setWebhookConfig(prev => ({
                          ...prev,
                          events: active
                            ? prev.events.filter(e => e !== event)
                            : [...prev.events, event],
                        }))}
                        className="px-2.5 py-1 rounded text-[11px] font-mono transition-all"
                        style={active ? {
                          background: "rgba(124,77,255,0.15)",
                          border: "1px solid rgba(124,77,255,0.35)",
                          color: "#7C4DFF",
                        } : {
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          color: "rgba(255,255,255,0.3)",
                        }}
                      >{event}</button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <button onClick={handleSave} className="btn-primary px-6 py-3 flex items-center gap-2 font-semibold">
            {saving ? (
              <><RefreshCw className="w-4 h-4 animate-spin" /> Saving...</>
            ) : saved ? (
              <><CheckCircle className="w-4 h-4" /> Saved!</>
            ) : (
              <><Webhook className="w-4 h-4" /> Save Webhook</>
            )}
          </button>
        </div>
      )}

      {/* Reports Tab */}
      {activeTab === "reports" && (
        <div className="max-w-2xl space-y-4">
          <p className="text-gray-500 text-sm">Generate executive reports for stakeholders and compliance audits.</p>

          {[
            { title: "Executive Security Summary", desc: "High-level overview for C-suite — threat posture, risk scores, incidents", type: "PDF", color: "#FF3366" },
            { title: "Technical Vulnerability Report", desc: "Full CVE breakdown, asset risk scores, remediation priorities", type: "PDF", color: "#FFAB00" },
            { title: "Compliance Audit Report", desc: "NIST CSF, SOC2 Type II, ISO 27001 compliance mapping", type: "PDF", color: "#00E5FF" },
            { title: "Simulation Analytics Export", desc: "RL agent training data, attack path analysis, success rates", type: "JSON", color: "#7C4DFF" },
          ].map(report => (
            <div key={report.title} className="glass-card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold"
                style={{ background: report.color + "15", border: "1px solid " + report.color + "30", color: report.color }}
              >{report.type}</div>
              <div className="flex-1">
                <p className="text-white font-medium text-sm">{report.title}</p>
                <p className="text-gray-500 text-xs mt-0.5">{report.desc}</p>
              </div>
              <button onClick={handleExportReport}
                className="px-4 py-2 rounded-lg text-xs font-mono flex items-center gap-2 transition-all hover:opacity-80"
                style={{ background: report.color + "15", border: "1px solid " + report.color + "30", color: report.color }}
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
            </div>
          ))}

          <div className="glass-card p-4 mt-6">
            <p className="text-[10px] font-mono text-gray-600 text-center">
              Made by <span className="text-[#00E5FF]">Harshit Kashyap</span> · Vanguard SOC Platform v1.0.0 · © 2024
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
