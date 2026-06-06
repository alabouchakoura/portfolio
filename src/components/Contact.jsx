import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const links = [
  { label: "GitHub", href: "https://github.com/alabouchakoura", symbol: "↗" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ala-bouchakoura-85937a237/", symbol: "↗" },
  { label: "Email", href: "mailto:a_bouchakoura@estin.dz", symbol: "→" },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      <section id="contact" ref={ref} style={{
        padding: "10rem 6rem",
        borderTop: "1px solid var(--border)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Giant background text */}
        <div style={{
          position: "absolute", bottom: "-2rem", left: 0, right: 0,
          fontFamily: "var(--font-display)", fontWeight: 800,
          fontSize: "clamp(5rem, 15vw, 14rem)",
          color: "var(--surface2)", letterSpacing: "-0.05em",
          lineHeight: 1, userSelect: "none", pointerEvents: "none",
          whiteSpace: "nowrap",
        }}>
          CONTACT
        </div>

        <div style={{ maxWidth: 1100, position: "relative" }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}
          >
            [ 04 — Contact ]
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7 }}
            style={{
              fontFamily: "var(--font-display)", fontWeight: 800,
              fontSize: "clamp(3rem, 7vw, 6rem)",
              letterSpacing: "-0.04em", lineHeight: 1.0,
              marginBottom: "2.5rem",
            }}
          >
            Let's build<br />
            <span style={{ color: "var(--accent)" }}>something</span><br />
            together.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            style={{
              color: "var(--text-muted)", lineHeight: 1.7, fontSize: "1rem",
              maxWidth: 480, marginBottom: "3.5rem",
            }}
          >
            I'm always open to interesting projects, collaborations, or just talking about code.
            Based in Algeria, available remotely.
          </motion.p>

          <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.1 }}
                style={{
                  display: "flex", alignItems: "center", gap: "0.6rem",
                  color: "var(--text)", textDecoration: "none",
                  fontFamily: "var(--font-display)", fontWeight: 600,
                  fontSize: "1rem",
                  border: "1px solid var(--border)", padding: "0.9rem 1.8rem",
                  transition: "all 0.25s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent)";
                  e.currentTarget.style.color = "var(--accent)";
                  e.currentTarget.style.background = "rgba(200,240,64,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--text)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {link.label}
                <span style={{ fontFamily: "var(--font-mono)" }}>{link.symbol}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <footer style={{
        borderTop: "1px solid var(--border)",
        padding: "2rem 6rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
          © 2026 AlA · ESTIN 2CP
        </span>
      </footer>
    </>
  );
}
