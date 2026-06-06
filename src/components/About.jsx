import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const facts = [
  { label: "School", value: "ESTIN — 2CP" },
  { label: "Focus", value: "Backend & Full Stack" },
  { label: "Stack", value: "Node.js-Express-React-Vite-MySQL" },
  { label: "Location", value: "(Guelma/Annaba),Algeria" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} style={{ padding: "10rem 6rem", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1100, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "start" }}>

        {/* Left */}
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{
              fontFamily: "var(--font-mono)", fontSize: "0.75rem",
              color: "var(--accent)", letterSpacing: "0.3em",
              textTransform: "uppercase", marginBottom: "1.5rem",
            }}
          >
            [ 01 — About ]
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-display)", fontWeight: 800,
              fontSize: "clamp(2.5rem, 5vw, 4rem)",
              lineHeight: 1.05, letterSpacing: "-0.03em",
              marginBottom: "2.5rem",
            }}
          >
            CS student.{" "}
            <span style={{ color: "var(--accent)" }}>Builder</span>{" "}
            at heart.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{
              color: "var(--text-muted)", lineHeight: 1.8, fontSize: "1rem",
              marginBottom: "1.5rem",
            }}
          >
            I'm a second-year preparatory cycle student at{" "}
            <span style={{ color: "var(--text)" }}>ESTIN</span>, studying
            Computer Science. Beyond coursework, I build production-grade
            apps that solve real local problems.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
            style={{ color: "var(--text-muted)", lineHeight: 1.8, fontSize: "1rem" }}
          >
            I lean backend-first — designing schemas, building REST APIs, managing
            auth flows — but I'm comfortable across the stack with React,
            Next.js,Vite and Supabase. I love shipping things that actually work.
          </motion.p>
        </div>

        {/* Right — fact cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: "var(--border)", border: "1px solid var(--border)" }}>
          {facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i + 0.3 }}
              style={{
                background: "var(--surface)", padding: "2rem",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "var(--surface2)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "var(--surface)"}
            >
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "0.75rem" }}>{f.label}</p>
              <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", color: "var(--text)" }}>{f.value}</p>
            </motion.div>
          ))}

          {/* Big accent cell */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            style={{
              gridColumn: "1 / -1",
              background: "var(--accent)", padding: "2rem",
              display: "flex", alignItems: "center", justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.1rem", color: "var(--bg)" }}>
              Open to collaborations
            </span>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "1.5rem", color: "var(--bg)" }}>→</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
