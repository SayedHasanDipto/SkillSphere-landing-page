"use client";
import { useState, useEffect, useRef } from "react";

const slides = [
  {
    id: "01",
    badge: "MOST POPULAR",
    headline: "Upgrade Your Skills Today",
    sub: "Join 200,000+ learners and master in-demand skills with expert-led courses.",
    cta: "Explore Courses",
    bg: "linear-gradient(135deg, #0f2460, #1565c0, #0288d1)",
    accent: "#38bdf8",
    stats: ["200K+ Students", "500+ Courses", "50+ Instructors", "4.8 Rating"],
  },
  {
    id: "02",
    badge: "NEW LAUNCH",
    headline: "Master AI & Machine Learning",
    sub: "Build real projects and land your dream role in the AI industry.",
    cta: "Start Learning",
    bg: "linear-gradient(135deg, #1a0533, #4a1580, #7c3aed)",
    accent: "#c4b5fd",
    stats: ["40K+ Enrolled", "12 Modules", "6 Projects", "Certificate"],
  },
  {
    id: "03",
    badge: "TOP RATED",
    headline: "Build Full-Stack Web Apps",
    sub: "From HTML to React and Node — become a complete developer.",
    cta: "Get Started",
    bg: "linear-gradient(135deg, #052e16, #065f46, #059669)",
    accent: "#6ee7b7",
    stats: ["90K+ Learners", "8 Tracks", "Live Mentor", "Job Ready"],
  },
  {
    id: "04",
    badge: "BESTSELLER",
    headline: "UI/UX Design Mastery",
    sub: "Design beautiful interfaces users love. Master Figma & design systems.",
    cta: "Explore Design",
    bg: "linear-gradient(135deg, #450a0a, #991b1b, #ef4444)",
    accent: "#fca5a5",
    stats: ["55K+ Designers", "Figma Pro", "10 Projects", "4.9 Rating"],
  },
  {
    id: "05",
    badge: "FREE TRIAL",
    headline: "Data Science & Analytics",
    sub: "Python, SQL, Power BI — turn raw data into powerful insights.",
    cta: "Try For Free",
    bg: "linear-gradient(135deg, #1c1917, #b45309, #fbbf24)",
    accent: "#fde68a",
    stats: ["70K+ Students", "Python & SQL", "50 Datasets", "Projects"],
  },
];

const DELAY = 4000;

export default function HeroSection() {
  const [cur, setCur] = useState(0);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);
  const timerRef = useRef(null);

  const slide = slides[cur];

  const goTo = (i) => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(timerRef.current);
    setCur((i + slides.length) % slides.length);
    setProgress(0);
  };

  useEffect(() => {
    const startT = performance.now();

    const tick = (now) => {
      const p = Math.min(((now - startT) / DELAY) * 100, 100);
      setProgress(p);
      if (p < 100) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    timerRef.current = setTimeout(() => setCur((c) => (c + 1) % slides.length), DELAY);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(timerRef.current);
    };
  }, [cur]);

  return (
    <section style={{ ...styles.hero, background: slide.bg }}>
      <div style={{ ...styles.blob, background: `radial-gradient(ellipse at 70% 50%, ${slide.accent}28 0%, transparent 65%)` }} />

      <div style={styles.inner} key={cur}>
        <div style={styles.left}>
          <span style={{ ...styles.badge, borderColor: slide.accent + "55", color: slide.accent }}>
            {slide.badge}
          </span>
          <h1 style={styles.headline}>{slide.headline}</h1>
          <p style={styles.sub}>{slide.sub}</p>
          <button style={{ ...styles.cta, background: slide.accent }}>
            {slide.cta} →
          </button>
          <div style={styles.stats}>
            {slide.stats.map((s, i) => {
              const [val, ...rest] = s.split(" ");
              return (
                <div key={i} style={styles.stat}>
                  <span style={{ ...styles.statVal, color: slide.accent }}>{val}</span>
                  <span style={styles.statLabel}>{rest.join(" ")}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={styles.right}>
          <span style={{ ...styles.bigNum, color: slide.accent + "1a" }}>{slide.id}</span>
        </div>
      </div>

      {/* Dots only — no arrows */}
      <div style={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              ...styles.dot,
              width: i === cur ? 24 : 7,
              background: i === cur ? slide.accent : "rgba(255,255,255,0.3)",
            }}
          />
        ))}
      </div>

      <div style={styles.progressTrack}>
        <div style={{ ...styles.progressBar, width: `${progress}%`, background: slide.accent }} />
      </div>
    </section>
  );
}

const styles = {
  hero: {
    position: "relative",
    minHeight: "88vh",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
    transition: "background 0.7s ease",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
  },
  blob: { position: "absolute", inset: 0, pointerEvents: "none" },
  inner: {
    position: "relative",
    zIndex: 2,
    maxWidth: 1100,
    width: "100%",
    margin: "0 auto",
    padding: "64px 48px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 32,
    animation: "fadeUp 0.5s ease",
  },
  left: { flex: 1, maxWidth: 560, display: "flex", flexDirection: "column", gap: 16 },
  badge: {
    display: "inline-block",
    border: "1px solid",
    borderRadius: 20,
    padding: "3px 12px",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.2em",
    width: "fit-content",
  },
  headline: {
    fontSize: "clamp(30px, 4.5vw, 52px)",
    fontWeight: 800,
    color: "#fff",
    lineHeight: 1.1,
    letterSpacing: "-0.03em",
    margin: 0,
  },
  sub: { color: "rgba(255,255,255,0.55)", fontSize: 16, lineHeight: 1.65, margin: 0 },
  cta: {
    padding: "13px 28px",
    borderRadius: 10,
    border: "none",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    color: "#0a0a0a",
    width: "fit-content",
  },
  stats: { display: "flex", gap: 28, flexWrap: "wrap", marginTop: 8 },
  stat: { display: "flex", flexDirection: "column", gap: 2 },
  statVal: { fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" },
  statLabel: { fontSize: 11, color: "rgba(255,255,255,0.35)", letterSpacing: "0.05em" },
  right: { flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" },
  bigNum: {
    fontSize: "clamp(80px, 14vw, 160px)",
    fontWeight: 900,
    lineHeight: 1,
    letterSpacing: "-0.05em",
    fontFamily: "Georgia, serif",
    userSelect: "none",
  },
  dots: {
    position: "absolute",
    bottom: 24,
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    alignItems: "center",
    gap: 6,
    zIndex: 10,
  },
  dot: { height: 7, borderRadius: 4, border: "none", cursor: "pointer", padding: 0, transition: "all 0.3s ease" },
  progressTrack: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 3,
    background: "rgba(255,255,255,0.06)",
    zIndex: 10,
  },
  progressBar: { height: "100%", borderRadius: 3, transition: "width 0.05s linear" },
};