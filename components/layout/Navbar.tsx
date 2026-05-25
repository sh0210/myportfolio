"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { scrollToSection } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const handleNav = (id: string) => {
    scrollToSection(id);
    setOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(7,11,20,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(99,179,237,0.12)" : "none",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-lg font-extrabold tracking-tight"
          style={{ fontFamily: "var(--font-syne)", color: "var(--color-text)", background: "none", border: "none", cursor: "pointer" }}
        >
          <span style={{ color: "var(--color-blue)" }}>S</span>harayu
          <span style={{ color: "var(--color-muted)" }}>.dev</span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => handleNav(l.id)}
              className="text-xs px-3 py-1.5 rounded-md transition-all duration-200"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-muted)",
                background: "none",
                border: "none",
                cursor: "pointer",
                letterSpacing: "0.03em",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLButtonElement).style.color = "var(--color-text)";
                (e.target as HTMLButtonElement).style.background = "rgba(99,179,237,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLButtonElement).style.color = "var(--color-muted)";
                (e.target as HTMLButtonElement).style.background = "none";
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("contact")}
            className="ml-2 text-xs px-4 py-1.5 rounded-md text-white"
            style={{
              fontFamily: "var(--font-mono)",
              background: "linear-gradient(135deg,#2B6CB0,#553C9A)",
              border: "none",
              cursor: "pointer",
              letterSpacing: "0.04em",
            }}
          >
            Hire Me
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text)" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden absolute top-16 left-0 right-0 py-4 px-6 flex flex-col gap-2"
          style={{ background: "rgba(7,11,20,0.98)", borderBottom: "1px solid rgba(99,179,237,0.12)" }}
        >
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => handleNav(l.id)}
              className="text-sm py-2 text-left"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-muted)",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => handleNav("contact")}
            className="text-sm py-2 px-4 rounded-md text-white mt-2"
            style={{
              fontFamily: "var(--font-mono)",
              background: "linear-gradient(135deg,#2B6CB0,#553C9A)",
              border: "none",
              cursor: "pointer",
            }}
          >
            Hire Me
          </button>
        </div>
      )}
    </nav>
  );
}
