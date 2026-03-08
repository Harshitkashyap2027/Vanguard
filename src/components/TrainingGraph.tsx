"use client";

import { useState, useEffect, useCallback } from "react";
import {
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine, Area, AreaChart
} from "recharts";

interface TrainingDataPoint {
  episode: number;
  reward: number;
  avgReward: number;
  successRate: number;
  explorationRate: number;
}

function generateTrainingData(episodes: number): TrainingDataPoint[] {
  const data: TrainingDataPoint[] = [];
  let reward = -50;
  let avgReward = -50;
  for (let i = 1; i <= episodes; i++) {
    const noise = (Math.random() - 0.5) * 30;
    const trend = i * 0.8;
    reward = Math.min(100, -50 + trend + noise);
    avgReward = avgReward * 0.97 + reward * 0.03;
    data.push({
      episode: i,
      reward: parseFloat(reward.toFixed(1)),
      avgReward: parseFloat(avgReward.toFixed(1)),
      successRate: Math.min(95, Math.max(0, (i / episodes) * 80 + Math.random() * 15)),
      explorationRate: Math.max(5, 100 - i * (95 / episodes)),
    });
  }
  return data;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 text-xs">
      <p className="text-gray-400 mb-2 font-mono">Episode {label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-300">{p.name}:</span>
          <span className="font-mono font-bold" style={{ color: p.color }}>
            {p.value.toFixed(1)}
          </span>
        </div>
      ))}
    </div>
  );
}

interface TrainingGraphProps {
  isRunning: boolean;
  onReset: boolean;
}

export default function TrainingGraph({ isRunning, onReset }: TrainingGraphProps) {
  const [data, setData] = useState<TrainingDataPoint[]>([]);
  const [currentEpisode, setCurrentEpisode] = useState(0);
  const fullData = generateTrainingData(200);

  const reset = useCallback(() => {
    setData([]);
    setCurrentEpisode(0);
  }, []);

  useEffect(() => {
    if (onReset) reset();
  }, [onReset, reset]);

  useEffect(() => {
    if (!isRunning) return;
    if (currentEpisode >= fullData.length) return;

    const interval = setInterval(() => {
      setCurrentEpisode(prev => {
        const next = prev + 2;
        setData(fullData.slice(0, next));
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning, currentEpisode, fullData]);

  const latestPoint = data[data.length - 1];

  return (
    <div className="w-full h-full flex flex-col">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Current Reward", value: latestPoint?.reward?.toFixed(1) ?? "—", color: "#00E5FF", suffix: "" },
          { label: "Avg Reward", value: latestPoint?.avgReward?.toFixed(1) ?? "—", color: "#00BFA5", suffix: "" },
          { label: "Success Rate", value: latestPoint?.successRate?.toFixed(0) ?? "—", color: "#FFAB00", suffix: "%" },
        ].map(stat => (
          <div key={stat.label} className="glass-card p-3 text-center">
            <p className="text-gray-500 text-[10px] uppercase tracking-wider mb-1">{stat.label}</p>
            <p className="font-mono font-bold text-lg" style={{ color: stat.color }}>
              {stat.value}{stat.suffix}
            </p>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="rewardGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00E5FF" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00E5FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="avgGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00BFA5" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#00BFA5" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="episode"
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "'Fira Code'" }}
              label={{ value: "Episodes", position: "insideBottom", offset: -2, fill: "rgba(255,255,255,0.3)", fontSize: 10 }}
            />
            <YAxis
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontFamily: "'Fira Code'" }}
              domain={[-60, 110]}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={0} stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" />
            <Legend
              wrapperStyle={{ fontSize: 11, fontFamily: "'Fira Code'" }}
              formatter={(value) => <span style={{ color: "rgba(255,255,255,0.6)" }}>{value}</span>}
            />
            <Area
              type="monotone"
              dataKey="reward"
              name="Episode Reward"
              stroke="#00E5FF"
              strokeWidth={1.5}
              fill="url(#rewardGrad)"
              dot={false}
              isAnimationActive={false}
            />
            <Area
              type="monotone"
              dataKey="avgReward"
              name="Avg Reward"
              stroke="#00BFA5"
              strokeWidth={2}
              fill="url(#avgGrad)"
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Progress bar */}
      <div className="mt-3">
        <div className="flex justify-between text-[10px] font-mono text-gray-500 mb-1">
          <span>Training Progress</span>
          <span>{currentEpisode} / {fullData.length} episodes</span>
        </div>
        <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.06)]">
          <div
            className="h-full rounded-full transition-all duration-100"
            style={{
              width: `${(currentEpisode / fullData.length) * 100}%`,
              background: "linear-gradient(90deg, #00E5FF, #00BFA5)",
              boxShadow: "0 0 8px rgba(0,229,255,0.5)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
