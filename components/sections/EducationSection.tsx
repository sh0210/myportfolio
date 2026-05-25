"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { EDUCATION, CERTS } from "@/lib/constants";

export function EducationSection() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionTitle label="Background" title="Education & Certifications" />

        {EDUCATION.map((e) => (
          <div
            key={e.degree}
            className="rounded-2xl p-6 mb-5 flex gap-5 items-start"
            style={{
              background: "var(--bg-card)",
              border: "1px solid rgba(99,179,237,0.12)",
            }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{
                background: "rgba(99,179,237,0.1)",
                border: "1px solid rgba(99,179,237,0.12)",
              }}
            >
              {e.icon}
            </div>
            <div>
              <h3
                className="text-lg font-bold mb-1"
                style={{
                  fontFamily: "var(--font-syne)",
                  color: "var(--color-text)",
                }}
              >
                {e.degree}
              </h3>
              <div
                className="text-sm mb-1"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-blue)",
                }}
              >
                {e.institution}
              </div>
              <div
                className="text-xs mb-4"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-muted)",
                }}
              >
                {e.year} · {e.location}
              </div>
              {e.highlights.map((h) => (
                <div key={h} className="flex gap-2 mb-1">
                  <span style={{ color: "var(--color-blue)", flexShrink: 0 }}>
                    →
                  </span>
                  <span
                    className="text-sm"
                    style={{
                      fontFamily: "var(--font-mono)",
                      color: "var(--color-muted)",
                    }}
                  >
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <h3
          className="text-xl font-bold mb-5 mt-10"
          style={{
            fontFamily: "var(--font-syne)",
            color: "var(--color-text)",
          }}
        >
          Certifications
        </h3>

        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}
        >
          {CERTS.map((c) => (
            <div
              key={c.title}
              className="rounded-xl p-5 flex items-center gap-3 transition-all duration-200"
              style={{
                background: "var(--bg-card)",
                border: "1px solid rgba(99,179,237,0.12)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.borderColor = c.color + "44")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.borderColor = "rgba(99,179,237,0.12)")
              }
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                style={{
                  background: `${c.color}15`,
                  border: `1px solid ${c.color}25`,
                }}
              >
                {c.icon}
              </div>
              <div>
                <div
                  className="text-xs mb-1"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text)",
                  }}
                >
                  {c.title}
                </div>
                <div
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-muted)",
                    fontSize: "11px",
                  }}
                >
                  {c.issuer} · {c.year}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
