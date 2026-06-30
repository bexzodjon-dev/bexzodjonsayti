"use client";

import { useEffect, useState, useRef } from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpRight,
  ShoppingBag,
} from "lucide-react";
import MiniChart from "./MiniChart";

export type Category =
  | "tech"
  | "electronics"
  | "lifestyle"
  | "essentials";

export interface Product {
  id: string;
  name: string;
  nameUz: string;
  emoji: string;
  category: Category;
  price: number;
  currency: string;
  unit?: string;
  change: number; // percentage
  history: number[];
  tag?: string;
  volume?: number;
}

interface ProductCardProps {
  product: Product;
  delay?: number;
}

function generateNewPrice(current: number, history: number[]): { price: number; history: number[] } {
  const delta = (Math.random() - 0.48) * current * 0.018;
  const newPrice = Math.max(current * 0.5, current + delta);
  const newHistory = [...history.slice(-11), Math.round(newPrice * 100) / 100];
  return { price: Math.round(newPrice * 100) / 100, history: newHistory };
}

export default function ProductCard({ product, delay = 0 }: ProductCardProps) {
  const [price, setPrice] = useState(product.price);
  const [history, setHistory] = useState(product.history);
  const [change, setChange] = useState(product.change);
  const [flashClass, setFlashClass] = useState("");
  const prevPriceRef = useRef(product.price);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    const tick = () => {
      setPrice((curr) => {
        const { price: newPrice, history: newHist } = generateNewPrice(curr, history);
        const pct = ((newPrice - curr) / curr) * 100;

        setHistory(newHist);
        setChange(pct);

        const cls = newPrice > curr ? "price-up" : "price-down";
        setFlashClass(cls);
        setTimeout(() => setFlashClass(""), 1300);
        prevPriceRef.current = curr;

        return newPrice;
      });
    };

    const jitter = delay + Math.random() * 3000;
    const id = setTimeout(() => {
      tick();
      intervalRef.current = setInterval(tick, 3500 + Math.random() * 2500);
    }, jitter);

    return () => {
      clearTimeout(id);
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isUp   = change >= 0.05;
  const isDown = change <= -0.05;

  const categoryColors: Record<Category, string> = {
    tech:        "var(--sky-500)",
    electronics: "#7c3aed",
    lifestyle:   "#059669",
    essentials:  "#d97706",
  };
  const catColor = categoryColors[product.category];

  const fmt = (n: number) =>
    new Intl.NumberFormat("uz-UZ").format(Math.round(n));

  return (
    <article
      className="glass product-card rounded-2xl p-4 flex flex-col gap-3 cursor-pointer select-none"
      style={{
        animationDelay: `${delay}ms`,
      }}
      aria-label={`Product: ${product.nameUz}`}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className="text-2xl w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${catColor}12`, fontSize: "1.35rem" }}
            role="img"
            aria-label={product.name}
          >
            {product.emoji}
          </span>
          <div>
            <h3
              className="text-xs font-semibold leading-tight"
              style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
            >
              {product.nameUz}
            </h3>
            <p className="text-[10px] mt-0.5" style={{ color: "var(--text-muted)" }}>
              {product.name}
            </p>
          </div>
        </div>

        {/* Trend icon */}
        <span
          className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
          style={{
            background: isUp   ? "rgba(0,168,255,0.10)"
                       : isDown ? "rgba(224,90,122,0.10)"
                                : "rgba(0,0,0,0.04)",
          }}
        >
          {isUp   ? <TrendingUp  size={13} color="var(--sky-500)" />
           : isDown ? <TrendingDown size={13} color="#e05a7a" />
                    : <Minus      size={13} color="var(--text-muted)" />}
        </span>
      </div>

      {/* Price + chart row */}
      <div className="flex items-end justify-between gap-2">
        <div>
          <p
            className={`text-base font-bold leading-none ${flashClass}`}
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-primary)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {fmt(price)}{" "}
            <span className="text-[10px] font-normal" style={{ color: "var(--text-muted)" }}>
              {product.currency}
              {product.unit ? `/${product.unit}` : ""}
            </span>
          </p>

          <div className="flex items-center gap-1 mt-1.5">
            <span
              className="text-[10px] font-semibold"
              style={{ color: isUp ? "var(--sky-500)" : isDown ? "#e05a7a" : "var(--text-muted)" }}
            >
              {isUp ? "+" : ""}{change.toFixed(2)}%
            </span>
            <span className="text-[9px]" style={{ color: "var(--text-muted)" }}>bugun</span>
          </div>
        </div>

        <div className="flex-shrink-0">
          <MiniChart data={history} width={80} height={32} animated />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1 border-t" style={{ borderColor: "var(--glass-border)" }}>
        {product.tag && (
          <span
            className="tag"
            style={{
              background: `${catColor}12`,
              color: catColor,
              border: `1px solid ${catColor}30`,
            }}
          >
            {product.tag}
          </span>
        )}
        <span className="text-[9px] ml-auto" style={{ color: "var(--text-muted)" }}>
          {product.volume != null ? `Hajm: ${fmt(product.volume)} ta` : ""}
        </span>
      </div>
    </article>
  );
}
