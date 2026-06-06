import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const GRID_SIZE = 24;

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width / GRID_SIZE) + 1;
      const rows = Math.ceil(canvas.height / GRID_SIZE) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * GRID_SIZE;
          const y = j * GRID_SIZE;
          const dist = Math.sqrt((x - canvas.width / 2) ** 2 + (y - canvas.height / 2) ** 2);
          const wave = Math.sin(dist * 0.02 - t * 0.8) * 0.5 + 0.5;
          const alpha = wave * 0.18;
          ctx.beginPath();
          ctx.arc(x, y, 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200, 240, 64, ${alpha})`;
          ctx.fill();
        }
      }
      t += 0.03;
      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const word = (text, delay) => (
    <motion.span
      initial={{ opacity: 0, y: 60, skewY: 4 }}
      animate={{ opacity: 1, y: 0, skewY: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ display: "inline-block" }}
    >
      {text}
    </motion.span>
  );

  return (
    <section
      id="hero"
      style={{
        position: "relative", minHeight: "100vh",
        display: "flex", alignItems: "center",
        overflow: "hidden",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />

      {/* Side label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        style={{
          position: "absolute", left: "3rem", bottom: "3rem",
          fontFamily: "var(--font-mono)", fontSize: "0.7rem",
          color: "var(--text-muted)", letterSpacing: "0.2em",
          textTransform: "uppercase",
          writingMode: "vertical-rl", transform: "rotate(180deg)",
        }}
      >
        Algeria — 2026
      </motion.div>

      <div style={{ padding: "0 6rem", maxWidth: 1100, position: "relative" }}>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{
            fontFamily: "var(--font-mono)", fontSize: "0.8rem",
            color: "var(--accent)", letterSpacing: "0.3em",
            textTransform: "uppercase", marginBottom: "1.5rem",
          }}
        >
          [ Full Stack Developer ]
        </motion.p>

        <h1
          style={{
            fontFamily: "var(--font-display)", fontWeight: 800,
            fontSize: "clamp(4rem, 10vw, 9rem)", lineHeight: 0.95,
            letterSpacing: "-0.03em", marginBottom: "2.5rem",
            overflow: "hidden",
          }}
        >
          <div>{word("ALA", 0.3)}</div>
          <div style={{ color: "var(--accent)", marginLeft: "2rem" }}>{word("BUILDS", 0.5)}</div>
          <div style={{ marginLeft: "4rem" }}>{word("THINGS.", 0.7)}</div>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          style={{
            fontFamily: "var(--font-display)", fontWeight: 400,
            fontSize: "1.1rem", color: "var(--text-muted)",
            maxWidth: 520, lineHeight: 1.7, marginBottom: "3rem",
          }}
        >
          CS student at ESTIN · Backend-first developer · Building{" "}
          <span style={{ color: "var(--text)" }}>real products</span> for real problems
          in Algeria and beyond.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}
        >
          <a
            href="#projects"
            style={{
              background: "var(--accent)", color: "var(--bg)",
              padding: "0.9rem 2.2rem", fontFamily: "var(--font-display)",
              fontWeight: 700, fontSize: "0.9rem", letterSpacing: "0.05em",
              textDecoration: "none", textTransform: "uppercase",
              display: "inline-block",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translate(-3px, -3px)";
              e.target.style.boxShadow = "5px 5px 0 #40c8f0";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translate(0,0)";
              e.target.style.boxShadow = "none";
            }}
          >
            View Work
          </a>
          <a
            href="#contact"
            style={{
              color: "var(--text)", fontFamily: "var(--font-display)",
              fontWeight: 500, fontSize: "0.9rem", letterSpacing: "0.05em",
              textDecoration: "none", borderBottom: "1px solid var(--border)",
              paddingBottom: "2px", transition: "color 0.2s, border-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.color = "var(--accent)";
              e.target.style.borderColor = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "var(--text)";
              e.target.style.borderColor = "var(--border)";
            }}
          >
            Get in touch →
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        style={{
          position: "absolute", right: "3rem", bottom: "3rem",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
        }}
      >
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.15em" }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
          style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--accent), transparent)" }}
        />
      </motion.div>
    </section>
  );
}
