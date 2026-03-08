"use client";

import { useRef, useState, useCallback, Suspense } from "react";
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber";
import { OrbitControls, Text, Sphere, Line } from "@react-three/drei";
import * as THREE from "three";

interface NetworkNode {
  id: string;
  position: [number, number, number];
  type: "server" | "database" | "firewall" | "endpoint" | "attacker";
  label: string;
  ip: string;
  os: string;
  ports: number[];
  riskScore: number;
  status: "healthy" | "warning" | "critical" | "compromised";
}

interface NetworkEdge {
  from: string;
  to: string;
  isAttackPath?: boolean;
}

const mockNodes: NetworkNode[] = [
  { id: "fw1", position: [0, 0, 0], type: "firewall", label: "FW-CORE", ip: "10.0.0.1", os: "Fortinet FortiOS 7.2", ports: [22, 443, 8443], riskScore: 45, status: "warning" },
  { id: "srv1", position: [-3, 2, 1], type: "server", label: "WEB-01", ip: "10.0.1.10", os: "Ubuntu 22.04 LTS", ports: [22, 80, 443, 8080], riskScore: 72, status: "critical" },
  { id: "srv2", position: [3, 2, -1], type: "server", label: "APP-01", ip: "10.0.1.20", os: "CentOS 8", ports: [22, 8080, 9090], riskScore: 35, status: "healthy" },
  { id: "db1", position: [-2, -2, 2], type: "database", label: "DB-CROWN", ip: "10.0.2.5", os: "Ubuntu 20.04 LTS", ports: [5432, 22], riskScore: 91, status: "compromised" },
  { id: "db2", position: [2, -2, -2], type: "database", label: "DB-BACKUP", ip: "10.0.2.6", os: "Debian 11", ports: [3306, 22], riskScore: 28, status: "healthy" },
  { id: "ep1", position: [-4, 0, -1], type: "endpoint", label: "WS-001", ip: "10.0.3.101", os: "Windows 11 Pro", ports: [135, 139, 445], riskScore: 65, status: "warning" },
  { id: "ep2", position: [4, 0, 1], type: "endpoint", label: "WS-002", ip: "10.0.3.102", os: "macOS Ventura", ports: [22, 548], riskScore: 15, status: "healthy" },
  { id: "atk", position: [-5, 3, 3], type: "attacker", label: "THREAT", ip: "185.220.101.x", os: "Unknown", ports: [], riskScore: 100, status: "critical" },
];

const mockEdges: NetworkEdge[] = [
  { from: "atk", to: "srv1", isAttackPath: true },
  { from: "srv1", to: "db1", isAttackPath: true },
  { from: "fw1", to: "srv1" },
  { from: "fw1", to: "srv2" },
  { from: "fw1", to: "ep1" },
  { from: "fw1", to: "ep2" },
  { from: "srv1", to: "db2" },
  { from: "srv2", to: "db2" },
];

function getNodeColor(node: NetworkNode): string {
  if (node.status === "compromised") return "#FF3366";
  if (node.status === "critical") return "#FFAB00";
  if (node.status === "warning") return "#FFD600";
  if (node.type === "attacker") return "#FF3366";
  if (node.type === "firewall") return "#00BFA5";
  if (node.type === "database") return "#7C4DFF";
  return "#00E5FF";
}

interface NodeMeshProps {
  node: NetworkNode;
  onClick: (node: NetworkNode) => void;
  isSelected: boolean;
}

function NodeMesh({ node, onClick, isSelected }: NodeMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const color = getNodeColor(node);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      if (node.status === "compromised" || node.type === "attacker") {
        meshRef.current.rotation.x += 0.007;
      }
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 2 + node.riskScore) * 0.1;
      glowRef.current.scale.setScalar(scale);
    }
  });

  const handleClick = useCallback((e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onClick(node);
  }, [node, onClick]);

  const size = node.type === "firewall" ? 0.5 : node.type === "database" ? 0.45 : node.type === "attacker" ? 0.4 : 0.35;

  return (
    <group position={node.position}>
      {/* Glow sphere */}
      <Sphere ref={glowRef} args={[size * 1.8, 16, 16]}>
        <meshBasicMaterial color={color} transparent opacity={0.06} />
      </Sphere>
      {/* Outer ring for selected */}
      {isSelected && (
        <Sphere args={[size * 2.2, 32, 32]}>
          <meshBasicMaterial color={color} transparent opacity={0.15} wireframe />
        </Sphere>
      )}
      {/* Main node */}
      <Sphere
        ref={meshRef}
        args={[size, 32, 32]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered || isSelected ? 0.7 : 0.3}
          roughness={0.2}
          metalness={0.8}
          transparent
          opacity={0.9}
        />
      </Sphere>
      {/* Label */}
      <Text
        position={[0, size + 0.35, 0]}
        fontSize={0.18}
        color={color}
        anchorX="center"
        anchorY="bottom"
        font="https://fonts.gstatic.com/s/ficode/v15/uU9eCBsR6Z2vfE9aq3bN0A.woff2"
      >
        {node.label}
      </Text>
    </group>
  );
}

interface AttackPulseProps {
  from: [number, number, number];
  to: [number, number, number];
}

function AttackPulse({ from, to }: AttackPulseProps) {
  const ref = useRef<THREE.Mesh>(null);
  const progressRef = useRef(0);

  useFrame((_, delta) => {
    progressRef.current = (progressRef.current + delta * 0.4) % 1;
    if (ref.current) {
      const x = from[0] + (to[0] - from[0]) * progressRef.current;
      const y = from[1] + (to[1] - from[1]) * progressRef.current;
      const z = from[2] + (to[2] - from[2]) * progressRef.current;
      ref.current.position.set(x, y, z);
    }
  });

  return (
    <Sphere ref={ref} args={[0.12, 8, 8]}>
      <meshBasicMaterial color="#FF3366" transparent opacity={0.9} />
    </Sphere>
  );
}

function EdgeLine({ edge }: { edge: NetworkEdge }) {
  const fromNode = mockNodes.find(n => n.id === edge.from);
  const toNode = mockNodes.find(n => n.id === edge.to);
  if (!fromNode || !toNode) return null;

  const points = [
    new THREE.Vector3(...fromNode.position),
    new THREE.Vector3(...toNode.position),
  ];

  return (
    <>
      <Line
        points={points}
        color={edge.isAttackPath ? "#FF3366" : "#00E5FF"}
        lineWidth={edge.isAttackPath ? 2 : 0.8}
        transparent
        opacity={edge.isAttackPath ? 0.8 : 0.25}
      />
      {edge.isAttackPath && (
        <AttackPulse from={fromNode.position} to={toNode.position} />
      )}
    </>
  );
}

function Scene({ onNodeClick, selectedId }: { onNodeClick: (n: NetworkNode) => void; selectedId: string | null }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#00E5FF" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#7C4DFF" />
      <pointLight position={[0, 0, 0]} intensity={0.8} color="#001A1F" />

      {mockEdges.map((edge, i) => (
        <EdgeLine key={i} edge={edge} />
      ))}
      {mockNodes.map(node => (
        <NodeMesh
          key={node.id}
          node={node}
          onClick={onNodeClick}
          isSelected={selectedId === node.id}
        />
      ))}

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={4}
        maxDistance={20}
        autoRotate
        autoRotateSpeed={0.3}
      />
    </>
  );
}

interface NodeDetailPanelProps {
  node: NetworkNode | null;
  onClose: () => void;
}

function NodeDetailPanel({ node, onClose }: NodeDetailPanelProps) {
  if (!node) return null;
  const color = getNodeColor(node);
  const statusColors: Record<string, string> = {
    healthy: "#00BFA5", warning: "#FFAB00", critical: "#FF3366", compromised: "#FF3366"
  };

  return (
    <div className="absolute top-4 right-4 w-80 z-20"
      style={{
        background: "rgba(11, 14, 20, 0.92)",
        border: `1px solid ${color}40`,
        borderRadius: "16px",
        backdropFilter: "blur(20px)",
        boxShadow: `0 0 40px ${color}20, 0 4px 30px rgba(0,0,0,0.5)`,
      }}
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full animate-pulse" style={{ background: color, boxShadow: `0 0 8px ${color}` }} />
            <h3 className="text-white font-bold text-lg">{node.label}</h3>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors text-xl leading-none">×</button>
        </div>

        <div className="space-y-3">
          <InfoRow label="IP Address" value={node.ip} mono />
          <InfoRow label="Operating System" value={node.os} />
          <InfoRow label="Node Type" value={node.type.toUpperCase()} />
          <div className="flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.05)]">
            <span className="text-gray-500 text-xs uppercase tracking-wider">Status</span>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded"
              style={{
                color: statusColors[node.status],
                background: `${statusColors[node.status]}15`,
                border: `1px solid ${statusColors[node.status]}40`,
              }}
            >{node.status.toUpperCase()}</span>
          </div>

          {/* Risk Score */}
          <div className="py-2 border-b border-[rgba(255,255,255,0.05)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-500 text-xs uppercase tracking-wider">Risk Score</span>
              <span className="font-mono font-bold text-sm" style={{ color }}>{node.riskScore}/100</span>
            </div>
            <div className="h-2 rounded-full bg-[rgba(255,255,255,0.08)] overflow-hidden">
              <div className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${node.riskScore}%`,
                  background: `linear-gradient(90deg, ${color}, ${color}80)`,
                  boxShadow: `0 0 8px ${color}`,
                }} />
            </div>
          </div>

          {/* Open Ports */}
          {node.ports.length > 0 && (
            <div className="py-2">
              <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Open Ports</p>
              <div className="flex flex-wrap gap-1.5">
                {node.ports.map(port => (
                  <span key={port} className="px-2 py-0.5 rounded text-[11px] font-mono"
                    style={{
                      background: "rgba(0,229,255,0.08)",
                      border: "1px solid rgba(0,229,255,0.2)",
                      color: "#00E5FF",
                    }}
                  >{port}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[rgba(255,255,255,0.05)]">
      <span className="text-gray-500 text-xs uppercase tracking-wider">{label}</span>
      <span className={`text-gray-200 text-xs ${mono ? "font-mono text-[#00E5FF]" : ""}`}>{value}</span>
    </div>
  );
}

export default function NetworkTopology() {
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);

  return (
    <div className="relative w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        style={{ background: "transparent" }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <Scene onNodeClick={setSelectedNode} selectedId={selectedNode?.id ?? null} />
        </Suspense>
      </Canvas>
      <NodeDetailPanel node={selectedNode} onClose={() => setSelectedNode(null)} />
    </div>
  );
}

export { mockNodes };
