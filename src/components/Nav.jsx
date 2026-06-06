import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const links = ["About", "Projects", "Skills", "Contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: "1.2rem 3rem",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        background: scrolled ? "rgba(10,10,8,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #2a2a26" : "none",
        transition: "all 0.4s ease",
      }}
    >
      <a href="#" style={{ fontFamily: "var(--font-mono)", color: "var(--accent)", fontSize: "1rem", textDecoration: "none", letterSpacing: "0.1em" }}>
        ALA.DEV
      </a>
      <div style={{ display: "flex", gap: "2.5rem" }}>
        {links.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              color: "var(--text-muted)", textDecoration: "none",
              fontFamily: "var(--font-display)", fontWeight: 500, fontSize: "0.85rem",
              letterSpacing: "0.08em", textTransform: "uppercase",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "var(--accent)")}
            onMouseLeave={(e) => (e.target.style.color = "var(--text-muted)")}
          >
            {link}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
