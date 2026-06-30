"use client";

import { useEffect, useState } from "react";
import MiniChart from "./MiniChart";
import { BarChart2, TrendingUp, TrendingDown } from "lucide-react";

interface MarketStat {
  label: string;
  value: string;
  sublabel?: string;
  change?: number;
  chartData?: number[];
}

function randomWalk(base: number, steps: number, volatility = 0.03): number[] {
  const arr = [base];
  for (let i = 1; i < steps; i++) {
    arr.push(Math.max(0, arr[i - 1] * (1 + (Math.random() - 0.48) * volatility)));
  }
  return arr.map((v) => Math.round(v * 100) / 100);
}

const STATS: MarketStat[] = [
  {
    label: "Bugungi aylanma",
    value: "₿ 847.2M",
    sublabel: "so'm",
    change: 3.4,
    chartData: randomWalk(800, 12, 0.04),
  },
  {
    label: "Faol mahsulotlar",
    value: "18",
    sublabel: "kategoriya",
    change: 0,
    chartData: randomWalk(16, 12, 0.015),
  },
  {
    label: "O'rtacha narx indeksi",
    value: "124.8",
    sublabel: "ball",
    change: 1.8,
    chartData: randomWalk(120, 12, 0.025),
  },
  {
    label: "Narx pasayishi",
    value: "3",
    sublabel: "mahsulot",
    change: -0.5,
    chartData: randomWalk(4, 12, 0.06),
  },
];

export default function MarketStatsBar() {
  const [stats, setStats] = useState(STATS);

  useEffect(() => {
    const id = setInterval(() => {
      setStats((prev) =>
        prev.map((s) => ({
          ...s,
          change: s.change != null
            ? parseFloat((s.change + (Math.random() - 0.5) * 0.3).toFixed(2))
            : s.change,
          chartData: s.chartData
            ? [...(s.chartData.slice(1)), s.chartData[s.chartData.length - 1] * (1 + (Math.random() - 0.48) * 0.025)]
            : s.chartData,
        }))
      );
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => (
        <div key={i} className="glass rounded-xl px-4 py-3 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px]" style={{ color: "var(--text-muted)" }}>
              {stat.label}
            </span>
            {stat.change != null && (
              <span
                className="flex items-center gap-0.5 text-[9px] font-semibold"
                style={{ color: stat.change >= 0 ? "var(--sky-500)" : "#e05a7a" }}
              >
                {stat.change >= 0 ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
                {stat.change >= 0 ? "+" : ""}{stat.change.toFixed(1)}%
              </span>
            )}
          </div>
          <div className="flex items-end justify-between gap-2">
            <div>
              <p
                className="text-xl font-bold leading-none"
                style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
              >
                {stat.value}
              </p>
              {stat.sublabel && (
                <p className="text-[9px] mt-0.5" style={{ color: "var(--text-muted)" }}>
                  {stat.sublabel}
                </p>
              )}
            </div>
            {stat.chartData && (
              <MiniChart data={stat.chartData} width={64} height={24} animated />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
