"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TECH } from "@/lib/constants";

const ALL_CATEGORIES = ["All", ...Array.from(new Set(TECH.map((t) => t.category)))];

export function TechStackSection() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? TECH : TECH.filter((t) => t.category === active);

  return (
    <section
      id="techstack"
      className="py-24 px-6"
      style={{
        background:
          "linear-gradient(180deg,transparent,rgba(13,19,33,0.5) 20%,rgba(13,19,33,0.5) 80%,transparent)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          label="Tools"
          title="Tech Stack & Tools"
          sub="The full toolkit I use for data analysis and visualization"
        />

        {/* Category filter */}
        <div className="flex gap-2 justify-center flex-wrap mb-10">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className="text-xs px-3.5 py-1.5 rounded-md transition-all duration-200"
              style={{
                fontFamily: "var(--font-mono)",
                background:
                  active === cat
                    ? "linear-gradient(135deg,#2B6CB0,#553C9A)"
                    : "none",
                border:
                  active === cat
                    ? "1px solid transparent"
                    : "1px solid rgba(99,179,237,0.12)",
                color: active === cat ? "#fff" : "var(--color-muted)",
                cursor: "pointer",
                letterSpacing: "0.05em",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech grid */}
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: "repeat(auto-fill,minmax(140px,1fr))",
          }}
        >
          {filtered.map((t, i) => (
            <div
              key={t.name}
              className="rounded-xl p-4 text-center transition-all duration-200"
              style={{
                background: "var(--bg-card)",
                border: "1px solid rgba(99,179,237,0.12)",
                animation: `fadeUp 0.4s ease forwards ${i * 0.04}s`,
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(99,179,237,0.28)";
                e.currentTarget.style.transform = "translateY(-3px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 24px rgba(99,179,237,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(99,179,237,0.12)";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div className="text-2xl mb-1.5">{t.icon}</div>
              <div
                className="text-xs mb-1"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-text)",
                }}
              >
                {t.name}
              </div>
              <div
                className="text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-dim)",
                  fontSize: "10px",
                }}
              >
                {t.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
