import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "lyceeDZ",
    tagline: "School Management System",
    desc: "Full-featured Saas for Algeria's lycée education system. ERD with level/branch junction tables, auth, file uploads via Multer + Supabase Storage, UUID-based student registration, and rate limiting.",
    stack: ["Node.js", "Express", "MySQL2", "Supabase", "JWT","React","Vite"],
    color: "#c8f040",
    status: "In Progress",
  },
  {
    number: "02",
    name: "Fret-DZ",
    tagline: "B2B Freight & Logistics Platform",
    desc: "Algerian freight marketplace connecting shippers and transporters across all 58 wilayas. Multi-step shipment creation, RLS policies, 5-star rating system, transporter profiles, and live status guards.",
    stack: ["Next.js", "Supabase", "TypeScript", "Tailwind", "PostgreSQL"],
    color: "#40c8f0",
    status: "Deployed",
  },
  {
    number: "03",
    name: "GitHub Release Tracker Bot",
    tagline: "Telegram Automation Bot",
    desc: "Telegram bot that monitors GitHub repos and notifies users of new releases via cron-scheduled polling. Built with state machine conversation flow, inline keyboards, and deployed on Azure App Service.",
    stack: ["Node.js", "node-telegram-bot-api", "node-cron", "SQLite", "Azure"],
    color: "#f0a040",
    status: "Deployed",
  },
  {
    number: "04",
    name: "BustedX",
    tagline: "Law Enforcement Case Management",
    desc: "Role-based platform for case tracking with JWT + MFA auth.",
    stack: ["React 19","Node js","Express.js", "MySQL", "Docker", "JWT/MFA"],
    color: "#f04060",
    status: "Complete",
  },
];

function ProjectCard({ project, index, inView }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? project.color : "var(--border)"}`,
        background: hovered ? "var(--surface2)" : "var(--surface)",
        padding: "2.5rem",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
      }}
    >
      {/* Background number */}
      <span style={{
        position: "absolute", right: "-0.5rem", top: "-1rem",
        fontFamily: "var(--font-display)", fontWeight: 800,
        fontSize: "8rem", color: project.color,
        opacity: hovered ? 0.08 : 0.04,
        transition: "opacity 0.3s",
        userSelect: "none", lineHeight: 1,
      }}>
        {project.number}
      </span>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
        <div>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "0.65rem",
            color: project.color, letterSpacing: "0.25em",
            textTransform: "uppercase", marginBottom: "0.5rem",
          }}>
            {project.tagline}
          </p>
          <h3 style={{
            fontFamily: "var(--font-display)", fontWeight: 800,
            fontSize: "1.8rem", letterSpacing: "-0.02em",
          }}>
            {project.name}
          </h3>
        </div>
        <span style={{
          fontFamily: "var(--font-mono)", fontSize: "0.6rem",
          color: project.status === "Deployed" ? "#40c8f0" : project.status === "Complete" ? "#c8f040" : "var(--text-muted)",
          letterSpacing: "0.15em", textTransform: "uppercase",
          border: `1px solid currentColor`, padding: "0.3rem 0.7rem",
          whiteSpace: "nowrap",
        }}>
          {project.status}
        </span>
      </div>

      <p style={{
        color: "var(--text-muted)", lineHeight: 1.7, fontSize: "0.9rem",
        marginBottom: "2rem", position: "relative",
      }}>
        {project.desc}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        {project.stack.map((tech) => (
          <span key={tech} style={{
            fontFamily: "var(--font-mono)", fontSize: "0.65rem",
            color: "var(--text-muted)", background: "var(--bg)",
            border: "1px solid var(--border)", padding: "0.3rem 0.7rem",
            letterSpacing: "0.05em",
          }}>
            {tech}
          </span>
        ))}
      </div>

      {/* Bottom accent line */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: 2, background: project.color, transformOrigin: "left",
        }}
      />
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} style={{ padding: "8rem 6rem", borderTop: "1px solid var(--border)" }}>
      <div style={{ maxWidth: 1100 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem" }}>
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}
            >
              [ 02 — Projects ]
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(2.5rem, 4vw, 3.5rem)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
            >
              Selected <span style={{ color: "var(--accent)" }}>Work</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.1em" }}
          >
            {projects.length} projects
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1px", background: "var(--border)" }}>
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
