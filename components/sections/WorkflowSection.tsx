"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { WORKFLOW } from "@/lib/constants";

export function WorkflowSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Process"
          title="My Analytics Workflow"
          sub="A structured, hypothesis-driven approach to every data problem"
        />

        <div className="flex gap-0 overflow-x-auto pb-4">
          {WORKFLOW.map((w, i) => (
            <div
              key={w.step}
              className="relative flex-shrink-0"
              style={{ flex: "1 0 200px", padding: "0 0.75rem" }}
            >
              {/* Connector line */}
              {i < WORKFLOW.length - 1 && (
                <div
                  className="absolute z-10"
                  style={{
                    top: "28px",
                    right: "-6px",
                    width: "12px",
                    height: "2px",
                    background: "linear-gradient(90deg,#63B3ED,#9F7AEA)",
                  }}
                />
              )}

              <div
                className="rounded-2xl p-5 h-full transition-all duration-200"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid rgba(99,179,237,0.12)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(99,179,237,0.28)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(99,179,237,0.12)")
                }
              >
                <div
                  className="text-xs mb-2 tracking-widest"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-blue)",
                    letterSpacing: "0.1em",
                  }}
                >
                  {w.step}
                </div>
                <div className="text-2xl mb-2.5">{w.icon}</div>
                <div
                  className="text-sm font-bold mb-2"
                  style={{
                    fontFamily: "var(--font-syne)",
                    color: "var(--color-text)",
                  }}
                >
                  {w.title}
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-muted)",
                    lineHeight: 1.65,
                  }}
                >
                  {w.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
