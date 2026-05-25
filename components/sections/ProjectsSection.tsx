"use client";

import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useInView } from "@/components/animations/useInView";
import { PROJECTS } from "@/lib/constants";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="rounded-2xl p-6 relative overflow-hidden transition-all duration-300"
      style={{
        background: "var(--bg-card)",
        border: `1px solid ${hovered ? project.color + "44" : "rgba(99,179,237,0.12)"}`,
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered ? `0 16px 48px ${project.color}18` : "none",
        opacity: inView ? 1 : 0,
        animation: inView
          ? `fadeUp 0.6s ease forwards ${index * 0.08}s`
          : "none",
      }}
    >
      {/* Corner glow */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: "120px",
          height: "120px",
          background: `radial-gradient(circle,${project.color}10 0%,transparent 70%)`,
        }}
      />

      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
          style={{
            background: `${project.color}18`,
            border: `1px solid ${project.color}30`,
          }}
        >
          {project.icon}
        </div>
        <span
          className="text-xs px-2.5 py-1 rounded"
          style={{
            fontFamily: "var(--font-mono)",
            color: project.color,
            background: `${project.color}12`,
            border: `1px solid ${project.color}25`,
            letterSpacing: "0.08em",
          }}
        >
          {project.type}
        </span>
      </div>

      {/* Title */}
      <h3
        className="text-base font-bold mb-3 leading-snug"
        style={{
          fontFamily: "var(--font-syne)",
          color: "var(--color-text)",
        }}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-4"
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--color-muted)",
          lineHeight: 1.7,
        }}
      >
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tags.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--color-muted)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(99,179,237,0.12)",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {/* Metrics */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.metrics.map((m) => (
          <div
            key={m}
            className="text-xs px-2 py-1 rounded"
            style={{
              fontFamily: "var(--font-mono)",
              color: project.color,
              background: `${project.color}0E`,
              whiteSpace: "nowrap",
            }}
          >
            {m}
          </div>
        ))}
      </div>

      {/* Link */}
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-xs transition-colors duration-200"
        style={{
          fontFamily: "var(--font-mono)",
          color: "var(--color-dim)",
          textDecoration: "none",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-blue)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLAnchorElement).style.color = "var(--color-dim)")
        }
      >
        <Github size={14} />
        View on GitHub
        <ExternalLink size={12} />
      </a>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-24 px-6"
      style={{
        background:
          "linear-gradient(180deg,transparent,rgba(13,19,33,0.6) 20%,rgba(13,19,33,0.6) 80%,transparent)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="Portfolio"
          title="Analytics Projects"
          sub="Practical data work showcasing end-to-end analytical thinking"
        />
        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))" }}
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
