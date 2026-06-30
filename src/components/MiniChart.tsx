"use client";

import { useEffect, useRef, useState } from "react";

interface DataPoint {
  x: number;
  y: number;
}

interface MiniChartProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  animated?: boolean;
}

export default function MiniChart({
  data,
  width = 120,
  height = 40,
  color = "#00a8ff",
  animated = true,
}: MiniChartProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (data.length < 2) return null;

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const range = maxVal - minVal || 1;

  const points: DataPoint[] = data.map((val, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - ((val - minVal) / range) * (height - 6) - 3,
  }));

  // Build smooth SVG path using bezier curves
  const pathD = points.reduce((path, point, i) => {
    if (i === 0) return `M ${point.x},${point.y}`;
    const prev = points[i - 1];
    const cpX = (prev.x + point.x) / 2;
    return `${path} C ${cpX},${prev.y} ${cpX},${point.y} ${point.x},${point.y}`;
  }, "");

  // Fill path (close area)
  const fillPath = `${pathD} L ${points[points.length - 1].x},${height} L 0,${height} Z`;

  const gradientId = `grad-${Math.random().toString(36).slice(2, 8)}`;

  const isUp = data[data.length - 1] >= data[0];
  const lineColor = isUp ? color : "#e05a7a";
  const fillColor = isUp ? "rgba(0,168,255,0.12)" : "rgba(224,90,122,0.10)";

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lineColor} stopOpacity="0.22" />
          <stop offset="100%" stopColor={lineColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Gradient fill area */}
      <path d={fillPath} fill={`url(#${gradientId})`} />

      {/* Main line */}
      <path
        ref={pathRef}
        d={pathD}
        stroke={lineColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className={mounted && animated ? "chart-line" : ""}
        style={{ strokeDasharray: 1000, strokeDashoffset: mounted ? 0 : 1000 }}
      />

      {/* End dot */}
      <circle
        cx={points[points.length - 1].x}
        cy={points[points.length - 1].y}
        r="2.5"
        fill={lineColor}
        opacity="0.9"
      />
    </svg>
  );
}
