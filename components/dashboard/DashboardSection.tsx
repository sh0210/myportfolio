"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { useInView } from "@/components/animations/useInView";
import { BAR_DATA, DASHBOARD_KPIS } from "@/lib/constants";

// Category breakdown — realistic for an e-commerce Kaggle dataset
const CATEGORY_DATA = [
  { label: "Electronics", pct: 42, color: "#63B3ED" },
  { label: "Clothing", pct: 33, color: "#9F7AEA" },
  { label: "Home & Kitchen", pct: 25, color: "#76E4F7" },
];

// Dataset badge shown in the header
const DATASET_TAG = "📂 E-Commerce Sales — Kaggle Demo Dataset · 5,126 records";

export function DashboardSection() {
  const [ref, inView] = useInView();

  return (
    <section id="dashboard" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Showcase"
          title="Dashboard Aesthetic"
          sub="Power BI–style layout built on a public e-commerce demo dataset"
        />

        <div
          ref={ref}
          className="rounded-2xl overflow-hidden transition-opacity duration-700"
          style={{
            background: "var(--bg-card)",
            border: "1px solid rgba(99,179,237,0.12)",
            boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
            opacity: inView ? 1 : 0,
          }}
        >
          {/* ── Title bar ── */}
          <div
            className="px-6 py-3 flex items-center justify-between flex-wrap gap-3"
            style={{
              borderBottom: "1px solid rgba(99,179,237,0.12)",
              background: "rgba(99,179,237,0.03)",
            }}
          >
            {/* macOS-style dots + file name */}
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                {["#FF5F57", "#FFBD2E", "#28C840"].map((c) => (
                  <div
                    key={c}
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <span
                className="text-xs"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-muted)",
                }}
              >
                ecommerce_analysis.pbix
              </span>
            </div>

            {/* Dataset origin badge */}
            <span
              className="text-xs px-3 py-1 rounded-full"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-blue)",
                background: "rgba(99,179,237,0.08)",
                border: "1px solid rgba(99,179,237,0.18)",
                letterSpacing: "0.02em",
              }}
            >
              {DATASET_TAG}
            </span>

            {/* Page tabs */}
            <div className="flex gap-5">
              {["Overview", "Orders", "Products", "Segments"].map((t) => (
                <span
                  key={t}
                  className="text-xs cursor-default"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color:
                      t === "Overview" ? "#63B3ED" : "var(--color-muted)",
                    borderBottom:
                      t === "Overview" ? "1px solid #63B3ED" : "none",
                    paddingBottom: "2px",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* ── KPI row ── */}
          <div
            className="p-6 grid gap-4"
            style={{
              gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
            }}
          >
            {DASHBOARD_KPIS.map((k) => (
              <div
                key={k.label}
                className="rounded-xl p-4"
                style={{
                  background: "rgba(99,179,237,0.04)",
                  border: "1px solid rgba(99,179,237,0.1)",
                }}
              >
                {/* Label */}
                <div
                  className="text-xs mb-1.5"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-dim)",
                  }}
                >
                  {k.label}
                </div>

                {/* Value */}
                <div
                  className="text-2xl font-bold mb-1"
                  style={{
                    fontFamily: "var(--font-syne)",
                    color: "var(--color-text)",
                  }}
                >
                  {k.value}
                </div>

                {/* Contextual note — neutral, not a growth claim */}
                <div
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: k.up
                      ? "rgba(104,211,145,0.85)"
                      : "rgba(252,129,129,0.8)",
                  }}
                >
                  {k.note}
                </div>
              </div>
            ))}
          </div>

          {/* ── Charts row ── */}
          <div
            className="px-6 pb-6 grid gap-4"
            style={{ gridTemplateColumns: "2fr 1fr" }}
          >
            {/* Quarterly order volume bar chart */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(99,179,237,0.03)",
                border: "1px solid rgba(99,179,237,0.1)",
              }}
            >
              <div
                className="text-xs mb-1"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-dim)",
                }}
              >
                Order Volume by Quarter (% of max — demo data)
              </div>
              <div
                className="text-xs mb-4"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "rgba(99,179,237,0.4)",
                  fontSize: "10px",
                }}
              >
                Source: Kaggle E-Commerce dataset · normalized scale
              </div>
              <div className="flex items-end gap-2" style={{ height: "100px" }}>
                {BAR_DATA.map((b, i) => (
                  <div
                    key={b.label}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <div
                      className="w-full rounded-t"
                      style={{
                        height: inView ? `${b.val}%` : "0%",
                        background:
                          i === 6
                            ? "linear-gradient(180deg,#63B3ED,#2B6CB0)"
                            : "rgba(99,179,237,0.28)",
                        transition: `height 1s cubic-bezier(0.4,0,0.2,1) ${i * 0.1}s`,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-dim)",
                        fontSize: "9px",
                      }}
                    >
                      {b.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category breakdown */}
            <div
              className="rounded-xl p-5"
              style={{
                background: "rgba(99,179,237,0.03)",
                border: "1px solid rgba(99,179,237,0.1)",
              }}
            >
              <div
                className="text-xs mb-1"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-dim)",
                }}
              >
                Revenue by Product Category
              </div>
              <div
                className="text-xs mb-4"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "rgba(99,179,237,0.4)",
                  fontSize: "10px",
                }}
              >
                3 segments · demo dataset
              </div>
              {CATEGORY_DATA.map((r) => (
                <div key={r.label} className="mb-3">
                  <div className="flex justify-between mb-1">
                    <span
                      className="text-xs"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-muted)",
                      }}
                    >
                      {r.label}
                    </span>
                    <span
                      className="text-xs"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: r.color,
                      }}
                    >
                      {r.pct}%
                    </span>
                  </div>
                  <div
                    className="rounded-full overflow-hidden"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      height: "4px",
                    }}
                  >
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: inView ? `${r.pct}%` : "0%",
                        background: r.color,
                        transition: "width 1.2s ease 0.4s",
                      }}
                    />
                  </div>
                </div>
              ))}

              {/* Bottom stat row */}
              <div
                className="mt-4 pt-3 flex justify-between"
                style={{ borderTop: "1px solid rgba(99,179,237,0.08)" }}
              >
                <div>
                  <div
                    className="text-xs mb-0.5"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-dim)",
                      fontSize: "10px",
                    }}
                  >
                    Repeat Customers
                  </div>
                  <div
                    className="text-sm font-bold"
                    style={{
                      fontFamily: "var(--font-syne)",
                      color: "var(--color-text)",
                    }}
                  >
                    31%
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className="text-xs mb-0.5"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-dim)",
                      fontSize: "10px",
                    }}
                  >
                    Conversion Rate
                  </div>
                  <div
                    className="text-sm font-bold"
                    style={{
                      fontFamily: "var(--font-syne)",
                      color: "var(--color-text)",
                    }}
                  >
                    2.9%
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Footer attribution strip ── */}
          <div
            className="px-6 py-2.5 flex items-center gap-2"
            style={{
              borderTop: "1px solid rgba(99,179,237,0.08)",
              background: "rgba(99,179,237,0.02)",
            }}
          >
            <span
              className="text-xs"
              style={{
                fontFamily: "var(--font-mono)",
                color: "rgba(99,179,237,0.35)",
                fontSize: "10px",
              }}
            >
              📌 All metrics are derived from publicly available demo/Kaggle
              datasets for portfolio purposes · not real business data
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
