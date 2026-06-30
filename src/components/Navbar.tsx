"use client";

import {
  Bell,
  Settings,
  Search,
  Zap,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);

  const now = new Date().toLocaleDateString("uz-UZ", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return (
    <header
      className="glass sticky top-0 z-50 px-4 sm:px-6 py-3 flex items-center justify-between gap-4"
      style={{ borderRadius: 0, borderLeft: "none", borderRight: "none", borderTop: "none" }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center animate-glow-pulse"
          style={{ background: "linear-gradient(135deg, var(--sky-400), var(--sky-600))" }}
        >
          <Zap size={16} color="white" strokeWidth={2.5} />
        </div>
        <div>
          <p
            className="text-sm font-bold leading-tight"
            style={{ fontFamily: "var(--font-display)", color: "var(--text-primary)" }}
          >
            MarketAI
          </p>
          <p className="text-[9px]" style={{ color: "var(--text-muted)" }}>
            Platform v2.0
          </p>
        </div>
      </div>

      {/* Nav links (desktop) */}
      <nav className="hidden md:flex items-center gap-1">
        {["Bosh sahifa", "Mahsulotlar", "Hisobotlar", "Sozlamalar"].map((label, i) => (
          <a
            key={label}
            href="#"
            className="px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all"
            style={{
              color: i === 0 ? "var(--sky-600)" : "var(--text-secondary)",
              background: i === 0 ? "rgba(0,168,255,0.08)" : "transparent",
            }}
            id={`nav-${label.toLowerCase().replace(/ /g, "-")}`}
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Right controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Search toggle */}
        <button
          onClick={() => setSearchOpen((p) => !p)}
          className="w-8 h-8 rounded-xl flex items-center justify-center transition-all"
          style={{
            background: searchOpen ? "rgba(0,168,255,0.1)" : "transparent",
            border: "1px solid var(--glass-border)",
          }}
          aria-label="Search"
          id="navbar-search-toggle"
        >
          <Search size={14} color="var(--text-secondary)" />
        </button>

        {/* Notification */}
        <button
          className="relative w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: "transparent", border: "1px solid var(--glass-border)" }}
          aria-label="Notifications"
          id="navbar-notifications"
        >
          <Bell size={14} color="var(--text-secondary)" />
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full"
            style={{ background: "var(--sky-500)" }}
          />
        </button>

        {/* Date chip */}
        <div
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl"
          style={{ background: "rgba(0,168,255,0.06)", border: "1px solid var(--glass-border)" }}
        >
          <span className="text-[10px] font-medium" style={{ color: "var(--text-secondary)" }}>
            {now}
          </span>
        </div>

        {/* Avatar */}
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white cursor-pointer"
          style={{ background: "linear-gradient(135deg, var(--sky-400), var(--sky-600))" }}
          id="navbar-avatar"
        >
          IT
        </div>
      </div>

      {/* Search bar (expandable) */}
      {searchOpen && (
        <div
          className="absolute top-full left-0 right-0 p-4 animate-fade-in"
          style={{ background: "var(--glass-bg)", backdropFilter: "blur(20px)", borderBottom: "1px solid var(--glass-border)" }}
        >
          <input
            autoFocus
            placeholder="Mahsulot yoki narxni qidiring…"
            className="chat-input w-full px-4 py-2.5 text-sm"
            id="navbar-search-input"
            aria-label="Global search"
          />
        </div>
      )}
    </header>
  );
}
