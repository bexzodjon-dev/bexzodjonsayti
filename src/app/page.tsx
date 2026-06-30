"use client";

import { useState, useMemo } from "react";
import { Sparkles, Globe, ArrowRight, RefreshCw } from "lucide-react";
import Navbar from "@/components/Navbar";
import AICopilot from "@/components/AICopilot";
import ProductCard from "@/components/ProductCard";
import TickerBar from "@/components/TickerBar";
import MarketStatsBar from "@/components/MarketStatsBar";
import LivePriceChart from "@/components/LivePriceChart";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import type { Category } from "@/components/ProductCard";

export default function Dashboard() {
  const [activeCategory, setActiveCategory] = useState<"all" | Category>("all");
  const [refreshKey, setRefreshKey] = useState(0);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const now = new Date();
  const timeStr = now.toLocaleTimeString("uz-UZ", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="min-h-screen" style={{ fontFamily: "var(--font-body)" }}>
      {/* ── Sticky Navbar ─────────────────────────── */}
      <Navbar />

      {/* ── Main layout ───────────────────────────── */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">

        {/* ── Hero Section ──────────────────────────── */}
        <section className="pt-10 pb-8 text-center relative">
          {/* Decorative glow blobs */}
          <div
            className="absolute inset-0 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="absolute"
              style={{
                width: 600,
                height: 400,
                borderRadius: "50%",
                background:
                  "radial-gradient(ellipse, rgba(0,168,255,0.08) 0%, transparent 70%)",
                top: -80,
                left: "50%",
                transform: "translateX(-50%)",
              }}
            />
          </div>

          <div className="relative">
            {/* Eyebrow label */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold"
                style={{
                  background: "rgba(0,168,255,0.08)",
                  border: "1px solid rgba(0,168,255,0.18)",
                  color: "var(--sky-600)",
                  letterSpacing: "0.08em",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-breathe"
                  style={{ background: "var(--sky-500)" }}
                />
                JONLI BOZOR · AI KUZATUV FAOL
              </span>
            </div>

            {/* Hero heading in Uzbek */}
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 leading-tight"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--text-primary)",
                letterSpacing: "-0.02em",
              }}
            >
              SOTUV MARKAZIGA{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, var(--sky-500) 0%, var(--sky-400) 50%, #7c3aed 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                XUSH KELIBSIZ!
              </span>
            </h1>

            <p
              className="text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-6"
              style={{ color: "var(--text-secondary)" }}
            >
              Jonli narxlar, sun'iy intellekt tahlili va real vaqt bozor
              ko'rsatkichlari bilan savdoni boshqaring.
            </p>

            {/* CTA Row */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all animate-glow-pulse"
                style={{
                  background:
                    "linear-gradient(135deg, var(--sky-500), var(--sky-600))",
                  boxShadow: "0 4px 20px rgba(0,168,255,0.35)",
                }}
                id="hero-cta-primary"
              >
                <Sparkles size={15} />
                AI Tahlilni Boshlash
              </button>
              <button
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all glass"
                style={{ color: "var(--text-secondary)" }}
                id="hero-cta-secondary"
              >
                Bozorni Ko'rish
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>

        {/* ── Live Ticker ────────────────────────────── */}
        <section className="mb-6" aria-label="Live ticker">
          <TickerBar />
        </section>

        {/* ── Market Stats ──────────────────────────── */}
        <section className="mb-6" aria-label="Market statistics">
          <MarketStatsBar />
        </section>

        {/* ── Two-column layout: Chart + AI ─────────── */}
        <section
          className="mb-8 grid gap-5"
          style={{ gridTemplateColumns: "1fr" }}
          aria-label="Analytics and AI"
        >
          <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
            {/* Live price chart */}
            <LivePriceChart />

            {/* AI Copilot */}
            <div style={{ minHeight: 480 }}>
              <AICopilot />
            </div>
          </div>
        </section>

        {/* ── Product Grid ──────────────────────────── */}
        <section aria-label="Product market grid">
          {/* Section header */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div>
              <p className="section-label">Mahsulot Bazasi</p>
              <h2
                className="text-base font-bold mt-0.5"
                style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
              >
                Jonli Narxlar
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {/* Refresh */}
              <button
                onClick={() => setRefreshKey((k) => k + 1)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] glass transition-all"
                style={{ color: "var(--text-secondary)" }}
                id="refresh-prices-button"
                aria-label="Refresh prices"
              >
                <RefreshCw size={11} />
                Yangilash
              </button>

              {/* Time display */}
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl"
                style={{
                  background: "rgba(0,168,255,0.06)",
                  border: "1px solid rgba(0,168,255,0.12)",
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-breathe"
                  style={{ background: "var(--sky-500)" }}
                />
                <span className="text-[10px] font-mono" style={{ color: "var(--sky-600)" }}>
                  {timeStr}
                </span>
              </div>
            </div>
          </div>

          {/* Category filter tabs */}
          <div
            className="flex gap-2 mb-5 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Product category filter"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.key as typeof activeCategory)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all"
                  style={{
                    background: isActive
                      ? "linear-gradient(135deg, var(--sky-500), var(--sky-600))"
                      : "rgba(255,255,255,0.7)",
                    color: isActive ? "white" : "var(--text-secondary)",
                    border: isActive ? "none" : "1px solid var(--glass-border)",
                    backdropFilter: "blur(12px)",
                    boxShadow: isActive ? "0 4px 16px rgba(0,168,255,0.3)" : "none",
                  }}
                  id={`category-tab-${cat.key}`}
                >
                  <span>{cat.emoji}</span>
                  {cat.label}
                  {isActive && (
                    <span
                      className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold"
                      style={{ background: "rgba(255,255,255,0.25)" }}
                    >
                      {filteredProducts.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Product cards grid */}
          <div
            key={refreshKey}
            className="grid gap-4"
            style={{
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(100%, 240px), 1fr))",
            }}
          >
            {filteredProducts.map((product, i) => (
              <div
                key={`${product.id}-${refreshKey}`}
                className="animate-slide-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <ProductCard product={product} delay={i * 200} />
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16 glass rounded-2xl">
              <p style={{ color: "var(--text-muted)" }}>
                Bu kategoriyada mahsulot topilmadi.
              </p>
            </div>
          )}
        </section>

        {/* ── Footer ────────────────────────────────── */}
        <footer className="mt-16 pt-8 border-t text-center" style={{ borderColor: "var(--glass-border)" }}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Globe size={12} color="var(--text-muted)" />
            <p className="text-[10px]" style={{ color: "var(--text-muted)" }}>
              MarketAI Platform · Barcha huquqlar himoyalangan © 2026
            </p>
          </div>
          <p className="text-[9px]" style={{ color: "var(--text-muted)", opacity: 0.6 }}>
            Narxlar real vaqtda yangilanadi. Ma'lumotlar faqat ma'lumot uchun.
          </p>
        </footer>
      </div>
    </div>
  );
}
