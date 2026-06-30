"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";

interface TickerItem {
  symbol: string;
  price: number;
  change: number;
}

const INITIAL_TICKERS: TickerItem[] = [
  { symbol: "SMARTFON", price: 4850000, change: 2.4 },
  { symbol: "NOUTBUK",  price: 9200000, change: -0.8 },
  { symbol: "TABLET",   price: 3100000, change: 1.2 },
  { symbol: "KLAVIATURA", price: 185000, change: 0.3 },
  { symbol: "SICHQON",  price: 125000, change: -0.5 },
  { symbol: "KARNAY",   price: 650000, change: 3.1 },
  { symbol: "SOAT",     price: 980000, change: 4.3 },
  { symbol: "AN'ANAVIY SOAT", price: 240000, change: 0.7 },
  { symbol: "BASSEYN",  price: 15000000, change: -1.2 },
  { symbol: "VELOSIPED",price: 2800000, change: 5.1 },
  { symbol: "SUVSOVUTGICH", price: 1750000, change: 0.0 },
  { symbol: "MINERAL SUV", price: 12000, change: 0.2 },
];

export default function TickerBar() {
  const [tickers, setTickers] = useState(INITIAL_TICKERS);

  useEffect(() => {
    const id = setInterval(() => {
      setTickers((prev) =>
        prev.map((t) => ({
          ...t,
          price: Math.round(t.price * (1 + (Math.random() - 0.5) * 0.005)),
          change: parseFloat((t.change + (Math.random() - 0.5) * 0.15).toFixed(2)),
        }))
      );
    }, 2500);
    return () => clearInterval(id);
  }, []);

  const fmt = (n: number) =>
    new Intl.NumberFormat("uz-UZ", { maximumFractionDigits: 0 }).format(n);

  const items = [...tickers, ...tickers]; // duplicate for infinite scroll

  return (
    <div
      className="glass rounded-xl py-2 px-4 flex items-center gap-4 overflow-hidden"
      style={{ borderRadius: 12 }}
    >
      {/* Label */}
      <div className="flex items-center gap-1.5 flex-shrink-0 pr-3 border-r" style={{ borderColor: "var(--glass-border)" }}>
        <Activity size={12} color="var(--sky-500)" />
        <span className="section-label text-[9px]">Jonli</span>
      </div>

      {/* Scrolling ticker */}
      <div className="ticker-wrap flex-1 overflow-hidden">
        <div
          className="flex gap-6 animate-ticker whitespace-nowrap"
          style={{ width: "max-content" }}
        >
          {items.map((t, i) => (
            <div key={i} className="flex items-center gap-2 flex-shrink-0">
              <span
                className="text-[10px] font-semibold tracking-wide"
                style={{ color: "var(--text-secondary)", fontFamily: "var(--font-display)" }}
              >
                {t.symbol}
              </span>
              <span
                className="text-[10px] font-bold"
                style={{ color: "var(--text-primary)", fontVariantNumeric: "tabular-nums" }}
              >
                {fmt(t.price)}
              </span>
              <span
                className="flex items-center gap-0.5 text-[9px] font-semibold"
                style={{ color: t.change >= 0 ? "var(--sky-500)" : "#e05a7a" }}
              >
                {t.change >= 0 ? (
                  <TrendingUp size={9} />
                ) : (
                  <TrendingDown size={9} />
                )}
                {t.change >= 0 ? "+" : ""}{t.change.toFixed(2)}%
              </span>
              <span
                style={{
                  width: 1,
                  height: 10,
                  background: "var(--glass-border)",
                  display: "inline-block",
                  verticalAlign: "middle",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
