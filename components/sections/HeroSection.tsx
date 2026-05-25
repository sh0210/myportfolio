"use client";

import { useState, useEffect } from "react";
import { GlowOrb } from "@/components/ui/GlowOrb";
import { scrollToSection } from "@/lib/utils";
import { useInView, useCountUp } from "@/components/animations/useInView";

const TITLES = [
  "Data Analyst",
  "Business Intelligence",
  "Data Visualization",
  "SQL Analytics",
];

function StatCounter({ label, value }: { label: string; value: number }) {
  const [ref, inView] = useInView();
  const count = useCountUp(value, 1200, inView);
  return (
    <div ref={ref} className="text-center">
      <div
        className="text-4xl font-extrabold leading-none"
        style={{ fontFamily: "var(--font-syne)", color: "var(--color-blue)" }}
      >
        {count}+
      </div>
      <div
        className="text-xs mt-1 tracking-widest"
        style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)" }}
      >
        {label}
      </div>
    </div>
  );
}

export function HeroSection() {
  const [typed, setTyped] = useState("");
  const [tIdx, setTIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const cur = TITLES[tIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (typed.length < cur.length) {
            setTyped(cur.slice(0, typed.length + 1));
          } else {
            setTimeout(() => setDeleting(true), 1200);
          }
        } else {
          if (typed.length > 0) {
            setTyped(typed.slice(0, -1));
          } else {
            setDeleting(false);
            setTIdx((i) => (i + 1) % TITLES.length);
          }
        }
      },
      deleting ? 50 : 80
    );
    return () => clearTimeout(timeout);
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ padding: "6rem 1.5rem 4rem" }}
    >
      <GlowOrb
        style={{
          width: 600,
          height: 600,
          background: "rgba(43,108,176,0.18)",
          top: -100,
          left: "10%",
        }}
      />
      <GlowOrb
        style={{
          width: 400,
          height: 400,
          background: "rgba(85,60,154,0.18)",
          bottom: 0,
          right: "5%",
        }}
      />

      <div className="relative z-10 text-center max-w-3xl w-full">
        {/* Available badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-xs mb-8"
          style={{
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.1em",
            color: "var(--color-blue)",
            background: "rgba(99,179,237,0.07)",
            border: "1px solid rgba(99,179,237,0.18)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "var(--color-green)", animation: "pulse 2s ease-in-out infinite" }}
          />
          Available for opportunities
        </div>

        {/* Name */}
        <h1
          className="font-extrabold leading-none mb-4"
          style={{
            fontFamily: "var(--font-syne)",
            fontSize: "clamp(2.4rem,6vw,4.2rem)",
            color: "var(--color-text)",
            letterSpacing: "-0.03em",
          }}
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">Sharayu Patil</span>
        </h1>

        {/* Typewriter */}
        <div
          className="mb-6"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "clamp(1rem,2.5vw,1.4rem)",
            color: "var(--color-blue)",
            minHeight: "2rem",
          }}
        >
          {typed}
          <span
            style={{
              borderRight: "2px solid var(--color-blue)",
              marginLeft: "2px",
              animation: "blink 1s step-end infinite",
            }}
          />
        </div>

        {/* Tagline */}
        <p
          className="max-w-lg mx-auto mb-10 leading-relaxed"
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "1rem",
            color: "var(--color-muted)",
            lineHeight: 1.75,
          }}
        >
          Aspiring Data Analyst turning raw data into actionable business
          insights. Specializing in SQL, Power BI, Python analytics, and
          interactive dashboards.
        </p>

        {/* CTAs */}
        <div className="flex gap-4 justify-center flex-wrap mb-14">
          <button
            onClick={() => scrollToSection("projects")}
            className="btn-primary text-sm px-7 py-3 rounded-lg glow-blue"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            View Projects →
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="btn-outline text-sm px-7 py-3 rounded-lg"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Contact Me
          </button>
        </div>

        {/* Stats */}
        <div className="flex gap-10 justify-center flex-wrap">
          <StatCounter label="Projects Completed" value={6} />
          <StatCounter label="Certifications" value={4} />
          <StatCounter label="Tools Mastered" value={16} />
        </div>
      </div>
    </section>
  );
}
