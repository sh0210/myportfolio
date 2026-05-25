interface SectionTitleProps {
  label: string;
  title: string;
  sub?: string;
}

export function SectionTitle({ label, title, sub }: SectionTitleProps) {
  return (
    <div className="text-center mb-14">
      <span
        className="inline-block text-xs tracking-widest uppercase px-4 py-1 rounded mb-4"
        style={{
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.2em",
          color: "var(--color-blue)",
          background: "rgba(99,179,237,0.08)",
          border: "1px solid rgba(99,179,237,0.2)",
        }}
      >
        {label}
      </span>
      <h2
        className="text-3xl md:text-4xl font-bold mb-3 leading-tight"
        style={{
          fontFamily: "var(--font-syne)",
          color: "var(--color-text)",
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h2>
      {sub && (
        <p
          className="text-base max-w-lg mx-auto"
          style={{ color: "var(--color-muted)" }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
