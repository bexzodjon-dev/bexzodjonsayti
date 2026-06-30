"use client";

import { useEffect, useState } from "react";
import MiniChart from "./MiniChart";
import { BarChart2 } from "lucide-react";

function rw(base: number, steps: number, vol = 0.04): number[] {
  const arr = [base];
  for (let i = 1; i < steps; i++)
    arr.push(Math.max(0, arr[i - 1] * (1 + (Math.random() - 0.47) * vol)));
  return arr.map((v) => Math.round(v * 10) / 10);
}

interface ChartSeries {
  name: string;
  data: number[];
  color: string;
}

const SERIES: ChartSeries[] = [
  { name: "Smartfon",    data: rw(4850, 24, 0.03), color: "#00a8ff" },
  { name: "Noutbuk",     data: rw(9200, 24, 0.025), color: "#7c3aed" },
  { name: "Tablet",      data: rw(3100, 24, 0.035), color: "#059669" },
  { name: "Velosiped",   data: rw(2800, 24, 0.04), color: "#d97706" },
];

export default function LivePriceChart() {
  const [series, setSeries] = useState(SERIES);
  const [active, setActive] = useState(0);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  useEffect(() => {
    const id = setInterval(() => {
      setSeries((prev) =>
        prev.map((s) => ({
          ...s,
          data: [
            ...s.data.slice(1),
            Math.max(0, s.data[s.data.length - 1] * (1 + (Math.random() - 0.47) * 0.025)),
          ],
        }))
      );
    }, 2000);
    return () => clearInterval(id);
  }, []);

  const current = series[active];
  const minVal = Math.min(...current.data);
  const maxVal = Math.max(...current.data);
  const range = maxVal - minVal || 1;

  const W = 480;
  const H = 120;
  const PAD = 8;

  const points = current.data.map((v, i) => ({
    x: PAD + (i / (current.data.length - 1)) * (W - PAD * 2),
    y: H - PAD - ((v - minVal) / range) * (H - PAD * 2),
  }));

  const pathD = points.reduce((p, pt, i) => {
    if (i === 0) return `M ${pt.x},${pt.y}`;
    const prev = points[i - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${p} C ${cx},${prev.y} ${cx},${pt.y} ${pt.x},${pt.y}`;
  }, "");

  const fillPath = `${pathD} L ${points[points.length-1].x},${H} L ${points[0].x},${H} Z`;

  const fmt = (n: number) =>
    new Intl.NumberFormat("uz-UZ", { maximumFractionDigits: 0 }).format(n);

  const lastVal = current.data[current.data.length - 1];
  const prevVal = current.data[current.data.length - 2];
  const pct = ((lastVal - prevVal) / prevVal) * 100;

  return (
    <div className="glass rounded-2xl p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <p className="section-label">Jonli Narx Grafigi</p>
          <p
            className="text-lg font-bold mt-1"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          >
            {fmt(Math.round(lastVal))}
            <span className="text-xs font-normal ml-1" style={{ color: "var(--text-muted)" }}>
              so'm
            </span>
          </p>
          <span
            className="text-xs font-semibold"
            style={{ color: pct >= 0 ? "var(--sky-500)" : "#e05a7a" }}
          >
            {pct >= 0 ? "+" : ""}{pct.toFixed(2)}% oxirgi yangilanish
          </span>
        </div>

        {/* Tab switcher */}
        <div
          className="flex gap-1 rounded-xl p-1"
          style={{ background: "rgba(0,168,255,0.06)", border: "1px solid var(--glass-border)" }}
        >
          {series.map((s, i) => (
            <button
              key={s.name}
              onClick={() => setActive(i)}
              className="px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all"
              style={{
                background: active === i ? "white" : "transparent",
                color: active === i ? "var(--text-primary)" : "var(--text-muted)",
                boxShadow: active === i ? "var(--glass-shadow)" : "none",
                fontFamily: "var(--font-display)",
              }}
              id={`chart-tab-${s.name.toLowerCase()}`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Chart */}
      <div className="w-full overflow-hidden rounded-xl" style={{ background: "rgba(0,168,255,0.02)" }}>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="w-full"
          style={{ height: 120 }}
        >
          <defs>
            <linearGradient id="bigGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={current.color} stopOpacity="0.2" />
              <stop offset="80%" stopColor={current.color} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle grid */}
          {[0.25, 0.5, 0.75].map((frac) => (
            <line
              key={frac}
              x1={PAD}
              x2={W - PAD}
              y1={PAD + frac * (H - PAD * 2)}
              y2={PAD + frac * (H - PAD * 2)}
              stroke="rgba(0,168,255,0.07)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}

          <path d={fillPath} fill="url(#bigGrad)" />
          <path
            d={pathD}
            stroke={current.color}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            className="chart-line"
          />

          {/* Last point dot */}
          <circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r="4"
            fill={current.color}
            className="animate-glow-pulse"
          />
          <circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r="8"
            fill={current.color}
            opacity="0.15"
            className="animate-pulse-ring"
          />
        </svg>
      </div>

      {/* Bottom stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Eng yuqori", value: fmt(Math.round(maxVal)) },
          { label: "Eng past",   value: fmt(Math.round(minVal)) },
          { label: "O'rtacha",   value: fmt(Math.round((minVal + maxVal) / 2)) },
        ].map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-[9px]" style={{ color: "var(--text-muted)" }}>{s.label}</p>
            <p
              className="text-xs font-bold mt-0.5"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
            >
              {s.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
