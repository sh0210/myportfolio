"use client";

import { NAV_LINKS, CONTACT } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="py-12 px-6 text-center"
      style={{ borderTop: "1px solid rgba(99,179,237,0.12)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div
          className="text-xl font-extrabold mb-2"
          style={{ fontFamily: "var(--font-syne)", color: "var(--color-text)" }}
        >
          <span style={{ color: "var(--color-blue)" }}>S</span>harayu Patil
        </div>
        <p
          className="text-xs mb-6"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-muted)" }}
        >
          Data Analyst · Business Intelligence · Data Visualization
        </p>

        <div className="flex gap-6 justify-center mb-6">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollToSection(l.id)}
              className="text-xs transition-colors duration-200"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-dim)",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLButtonElement).style.color = "var(--color-blue)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLButtonElement).style.color = "var(--color-dim)")
              }
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex gap-4 justify-center mb-6">
          <a
            href={`mailto:${CONTACT.email}`}
            className="p-2 rounded-lg transition-all duration-200"
            style={{ color: "var(--color-dim)", border: "1px solid rgba(99,179,237,0.12)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-blue)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(99,179,237,0.28)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-dim)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(99,179,237,0.12)";
            }}
            aria-label="Email"
          >
            <Mail size={16} />
          </a>
          <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg transition-all duration-200"
            style={{ color: "var(--color-dim)", border: "1px solid rgba(99,179,237,0.12)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-blue)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(99,179,237,0.28)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-dim)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(99,179,237,0.12)";
            }}
            aria-label="LinkedIn"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={CONTACT.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg transition-all duration-200"
            style={{ color: "var(--color-dim)", border: "1px solid rgba(99,179,237,0.12)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-blue)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(99,179,237,0.28)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-dim)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(99,179,237,0.12)";
            }}
            aria-label="GitHub"
          >
            <Github size={16} />
          </a>
        </div>

        <p
          className="text-xs"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-dim)" }}
        >
          © {new Date().getFullYear()} Sharayu Patil · All rights reserved ·
          Turning Data Into Actionable Business Insights
        </p>
      </div>
    </footer>
  );
}
