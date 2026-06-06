import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const categories = [
  {
    title: "Backend",
    skills: [
      { name: "Node.js / Express", level: 90 },
      { name: "MySQL / MySQL2", level: 85 },
      { name: "REST API Design", level: 88 },
      { name: "Auth (JWT / MFA)", level: 82 },
      { name: "Supabase / PostgreSQL", level: 66 },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", level: 66 },
      { name: "Next.js (App Router)", level: 60 },
      { name: "TypeScript", level: 70 },
      { name: "Tailwind CSS", level: 60 },
      { name: "Redux Toolkit", level: 60 },
    ],
  },
  {
    title: "Tools & Infra",
    skills: [
      { name: "Git / GitHub Actions", level: 85 },
      { name: "Docker / Compose", level: 70 },
      {name:"Postman",level:75},
      { name: "Azure App Service", level: 50 },
      { name: "SQLite", level: 80 },
      { name: "Multer / FormData", level: 82 },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "SQL", level: 85 },
      { name: "Python", level: 68 },
      {name:"C",level:20},
      { name: "Java (OOP)", level: 15 }
    ],
  },
];

function SkillBar({ skill, inView, delay }) {
  return (
    <div style={{ marginBottom: "1.2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" }}>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "0.85rem", color: "var(--text)" }}>
          {skill.name}
        </span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)" }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ height: 2, background: "var(--border)", position: "relative", overflow: "hidden" }}>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "absolute", inset: 0,
            background: "var(--accent)",
            transformOrigin: "left",
            width: `${skill.level}%`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} style={{ padding: "8rem 6rem", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1100 }}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}
        >
          [ 03 — Skills ]
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.5rem, 4vw, 3.5rem)", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: "4rem" }}
        >
          Tech <span style={{ color: "var(--accent)" }}>Stack</span>
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "4rem 6rem" }}>
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1 + 0.2 }}
            >
              <h3 style={{
                fontFamily: "var(--font-mono)", fontSize: "0.7rem",
                color: "var(--accent2)", letterSpacing: "0.2em",
                textTransform: "uppercase", marginBottom: "1.8rem",
                borderBottom: "1px solid var(--border)", paddingBottom: "0.8rem",
              }}>
                {cat.title}
              </h3>
              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  inView={inView}
                  delay={ci * 0.08 + si * 0.05 + 0.3}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
