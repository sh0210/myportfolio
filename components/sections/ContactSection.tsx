"use client";

import { useState } from "react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CONTACT } from "@/lib/constants";

const CONTACT_LINKS = [
  {
    icon: "📧",
    label: "Email",
    value: "sharayupatil67345@gmail.com",
    href: `mailto:${CONTACT.email}`,
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "/in/sharayu02",
    href: CONTACT.linkedin,
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: "/sh0210",
    href: CONTACT.github,
  },
];

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(99,179,237,0.12)",
  borderRadius: "8px",
  padding: "12px 14px",
  color: "var(--color-text)",
  fontSize: "0.85rem",
  fontFamily: "var(--font-mono)",
  outline: "none",
  marginBottom: "1rem",
  transition: "border-color 0.2s",
  boxSizing: "border-box",
};

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    const mailto = `mailto:${CONTACT.email}?subject=Portfolio Inquiry from ${encodeURIComponent(form.name)}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`;
    window.open(mailto);
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
      style={{
        background:
          "linear-gradient(180deg,transparent,rgba(13,19,33,0.6) 20%,rgba(13,19,33,0.6) 80%,transparent)",
      }}
    >
      <div className="max-w-2xl mx-auto">
        <SectionTitle
          label="Get in Touch"
          title="Let's Work Together"
          sub="Open to data analyst roles, internships, and analytics collaborations"
        />

        <div
          className="rounded-2xl p-8"
          style={{
            background: "var(--bg-card)",
            border: "1px solid rgba(99,179,237,0.12)",
          }}
        >
          {/* Contact links */}
          <div className="flex gap-4 mb-8 flex-wrap">
            {CONTACT_LINKS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl p-4 transition-all duration-200 block no-underline"
                style={{
                  flex: "1 0 160px",
                  background: "rgba(99,179,237,0.04)",
                  border: "1px solid rgba(99,179,237,0.12)",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(99,179,237,0.28)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "rgba(99,179,237,0.12)")
                }
              >
                <div className="text-xl mb-1">{c.icon}</div>
                <div
                  className="text-xs mb-0.5"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-dim)",
                  }}
                >
                  {c.label}
                </div>
                <div
                  className="text-xs"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: "var(--color-blue)",
                  }}
                >
                  {c.value}
                </div>
              </a>
            ))}
          </div>

          {sent ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✅</div>
              <div
                className="text-lg font-bold mb-2"
                style={{
                  fontFamily: "var(--font-syne)",
                  color: "var(--color-text)",
                }}
              >
                Message Ready!
              </div>
              <div
                className="text-sm"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-muted)",
                }}
              >
                Your mail client should have opened. Looking forward to
                connecting!
              </div>
            </div>
          ) : (
            <>
              <div
                className="grid gap-4 mb-0"
                style={{ gridTemplateColumns: "1fr 1fr" }}
              >
                <input
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--color-blue)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(99,179,237,0.12)")
                  }
                />
                <input
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  style={inputStyle}
                  onFocus={(e) =>
                    (e.target.style.borderColor = "var(--color-blue)")
                  }
                  onBlur={(e) =>
                    (e.target.style.borderColor = "rgba(99,179,237,0.12)")
                  }
                />
              </div>
              <textarea
                name="message"
                placeholder="Tell me about the opportunity or project..."
                value={form.message}
                onChange={handleChange}
                rows={5}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={(e) =>
                  (e.target.style.borderColor = "var(--color-blue)")
                }
                onBlur={(e) =>
                  (e.target.style.borderColor = "rgba(99,179,237,0.12)")
                }
              />
              <button
                onClick={handleSubmit}
                className="w-full py-3.5 rounded-lg text-sm text-white transition-opacity duration-200"
                style={{
                  fontFamily: "var(--font-mono)",
                  background: "linear-gradient(135deg,#2B6CB0,#553C9A)",
                  border: "none",
                  cursor: "pointer",
                  letterSpacing: "0.04em",
                  boxShadow: "0 0 32px rgba(99,179,237,0.2)",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLButtonElement).style.opacity = "0.88")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLButtonElement).style.opacity = "1")
                }
              >
                Send Message →
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
