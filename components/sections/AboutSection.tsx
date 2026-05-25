"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { CONTACT } from "@/lib/constants";

const ABOUT_ITEMS = [
  { label: "Focus Area", value: "Business Intelligence & Analytics" },
  { label: "Location", value: "Maharashtra, India" },
  { label: "Status", value: "Open to Opportunities" },
  { label: "Email", value: CONTACT.email },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 px-6"
      style={{
        background:
          "linear-gradient(180deg,transparent,rgba(13,19,33,0.5) 20%,rgba(13,19,33,0.5) 80%,transparent)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <SectionTitle label="About Me" title="Who I Am" />
        <div
          className="grid gap-16 items-center"
          style={{ gridTemplateColumns: "1fr 1fr" }}
        >
          <div>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-muted)",
                lineHeight: 1.85,
              }}
            >
              I&apos;m Sharayu Patil, an aspiring Data Analyst with a deep
              curiosity for turning messy data into clean, actionable insights.
              Currently pursuing my BCA, I&apos;ve spent the past two years
              building a solid foundation in SQL, Python, and business
              intelligence tools.
            </p>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-muted)",
                lineHeight: 1.85,
              }}
            >
              My analytical journey started with a genuine question: why do
              businesses make the decisions they do? The answer, I discovered,
              almost always lives in the data. I enjoy the full pipeline — from
              raw data wrangling to crafting dashboards that tell a compelling
              story for decision-makers.
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-muted)",
                lineHeight: 1.85,
              }}
            >
              I&apos;m actively seeking entry-level Data Analyst or BI Analyst
              roles where I can contribute real analytical value and grow
              alongside an ambitious team.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {ABOUT_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex justify-between items-center rounded-xl px-5 py-4"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid rgba(99,179,237,0.12)",
                }}
              >
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-dim)",
                  }}
                >
                  {item.label}
                </span>
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-text)",
                  }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
