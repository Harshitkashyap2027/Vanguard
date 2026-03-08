# Vanguard SOC Platform

A next-generation, enterprise-grade Security Operations Center platform with the **Deep-Ops Glassmorphism** design language.

**Made by Harshit Kashyap**

---

## Overview

Vanguard is a full-featured SOC (Security Operations Center) platform providing real-time 3D network topology visualization, AI-driven attack simulation, threat telemetry, and asset inventory management — wrapped in a stunning glassmorphism UI with deep obsidian aesthetics and electric cyan accents.

> This is a frontend-only demo platform using simulated/mock data, showcasing UI/UX patterns for enterprise security tooling.

---

## Features

### 🗺️ War Room — Live Network Topology
- Full-screen interactive **3D network visualization** powered by Three.js / React Three Fiber
- Animated spheres representing servers, databases, firewalls, and endpoints
- **Glowing red energy pulses** on active attack paths
- Click any node for a glassmorphism detail panel (IP, OS, open ports, risk score)
- Real-time HUD overlays showing active incidents and network health metrics

### 🧪 Simulation Studio — AI Playground
- Configure and launch **RL-based adversarial attack simulations**
- Crown Jewel target selector (customer DB, LDAP, Kubernetes, etc.)
- Agent configuration sliders: aggressiveness 1-10, reward shaping, max episodes, stealth mode
- **Live Recharts training graph** showing reward convergence over episodes
- Real-time agent console with timestamped attack logs

### 📡 Threat Telemetry — Activity Feed
- **Kill-Chain Matrix** visualizing the full MITRE ATT&CK framework
- Interactive phase timeline: Recon → Initial Access → Execution → Priv Esc → Lateral Move → Exfil
- **Live hacker terminal** auto-scrolling with agent actions and results
- **AI Remediation Engine** — expandable code snippets (firewall rules, patch commands) per attack path

### 🗂️ Asset Inventory — Posture Grid
- Smart data grid with IP, hostname, OS, risk score, and status for all network assets
- **Sparkline micro-charts** showing 30-day risk history per asset
- Risk distribution bar chart and vulnerability type breakdown
- Filtering by status/type, multi-column sorting, and pagination

### ⚙️ Deployment & Integration
- Integration cards for **Splunk, CrowdStrike, Elastic, AWS Security Hub, Azure Sentinel, PagerDuty**
- AWS/Azure credential configuration panels
- Outbound **webhook configurator** with event subscriptions
- **Report export** (Executive Summary, Technical, Compliance, Analytics)

---

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS + Custom CSS (glassmorphism) |
| 3D Graphics | Three.js + @react-three/fiber + @react-three/drei |
| Charts | Recharts |
| Animation | Framer Motion |
| Icons | Lucide React |
| Font | Inter (UI) + Fira Code (mono/terminal) |

---

## Getting Started

### Prerequisites
- Node.js 18.17+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/vanguard-soc.git
cd vanguard-soc

# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

---

## Project Structure

```
src/
  app/
    layout.tsx              - Root layout with sidebar navigation
    page.tsx                - War Room (3D topology dashboard)
    globals.css             - Global styles + glassmorphism utilities
    simulation/page.tsx     - Simulation Studio (AI playground)
    telemetry/page.tsx      - Threat Telemetry (activity feed)
    assets/page.tsx         - Asset Inventory (posture grid)
    settings/page.tsx       - Deployment & Integration settings
  components/
    Sidebar.tsx             - Navigation sidebar with threat level indicator
    NetworkTopology.tsx     - Interactive 3D Three.js visualization
    TrainingGraph.tsx       - Recharts RL agent training graph
    KillChainMatrix.tsx     - MITRE ATT&CK kill-chain timeline
    HackerTerminal.tsx      - Auto-scrolling agent action terminal
    AssetGrid.tsx           - Paginated data grid with sparklines
```

---

## Design Theme: Deep-Ops Glassmorphism

| Element | Value |
|---------|-------|
| Background | `#0B0E14` (Deep Obsidian) |
| Primary Accent | `#00E5FF` (Electric Cyan) |
| Threat Color | `#FF3366` (Vivid Crimson) |
| Warning Color | `#FFAB00` (Warning Amber) |
| Healthy Color | `#00BFA5` (Muted Teal) |
| Glass Effect | `backdrop-filter: blur(12px)` + semi-transparent borders |
| Code/Mono Font | Fira Code / JetBrains Mono |
| UI Font | Inter / Geist |

---

## Screenshots

*Run the app locally to see the full glassmorphism UI in action.*

| Page | Description |
|------|-------------|
| War Room | 3D network topology with attack path animations |
| Simulation Studio | RL agent training with live reward graph |
| Threat Telemetry | Kill-chain matrix + live terminal + AI remediation |
| Asset Inventory | Data grid with sparklines and risk heatmap |
| Deployment | Integration cards and credential management |

---

## Attribution

**Made by Harshit Kashyap**

This project was designed and built as a showcase of modern enterprise security tooling UI/UX patterns, combining cutting-edge web technologies (Next.js 14, Three.js, Recharts) with professional SOC platform design language.

---

## License

MIT License — free to use, modify, and distribute.

---

*Built with ❤️ by **Harshit Kashyap** — Vanguard SOC Platform v1.0.0*

