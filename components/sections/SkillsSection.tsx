"use client";

import { SectionTitle } from "@/components/ui/SectionTitle";
import { useInView } from "@/components/animations/useInView";
import { SKILLS } from "@/lib/constants";

function SkillBar({
  skill,
  index,
  animate,
}: {
  skill: (typeof SKILLS)[number];
  index: number;
  animate: boolean;
}) {
  return (
    <div
      className="rounded-xl p-4 transition-all duration-200"
      style={{
        background: "var(--bg-card)",
        border: "1px solid rgba(99,179,237,0.12)",
        opacity: animate ? 1 : 0,
        animation: animate
          ? `fadeUp 0.5s ease forwards ${index * 0.06}s`
          : "none",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.borderColor = "rgba(99,179,237,0.28)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.borderColor = "rgba(99,179,237,0.12)")
      }
    >
      <div className="flex justify-between items-center mb-2.5">
        <div className="flex items-center gap-2">
          <span className="text-lg">{skill.icon}</span>
          <span
            className="text-sm"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--color-text)",
            }}
          >
            {skill.name}
          </span>
        </div>
        <span
          className="text-xs font-bold"
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--color-blue)",
          }}
        >
          {skill.level}%
        </span>
      </div>
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ background: "rgba(99,179,237,0.08)", height: "5px" }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: animate ? `${skill.level}%` : "0%",
            background: "linear-gradient(90deg,#2B6CB0,#9F7AEA)",
            transition: `width 1.2s cubic-bezier(0.4,0,0.2,1) ${0.2 + index * 0.06}s`,
          }}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const [ref, inView] = useInView();
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionTitle
        label="Expertise"
        title="Core Analytical Skills"
        sub="Proficiency across the modern data analytics stack"
      />
      <div
        ref={ref}
        className="grid gap-4"
        style={{ gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))" }}
      >
        {SKILLS.map((s, i) => (
          <SkillBar key={s.name} skill={s} index={i} animate={inView} />
        ))}
      </div>
    </section>
  );
}
