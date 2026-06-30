import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ─── DATA ────────────────────────────────────────────────────────────────────
const courses = [
  {
    id: 1,
    tag: "01 — Marketing",
    title: "Digital Marketing",
    subtitle: "Basic & Advanced",
    desc: "Learn social media marketing, SEO, and analytics to build brand presence and grow online visibility.",
    accent: "#FF5C35",
    highlights: [
      { icon: "📣", label: "Social Media Platforms" },
      { icon: "📈", label: "Content & Trends" },
      { icon: "🔍", label: "SEO & Google Ranking" },
      { icon: "📊", label: "Analytics Tools" },
    ],
    link: "#",
  },
  {
    id: 2,
    tag: "02 — Creative",
    title: "Video Editing",
    subtitle: "Professional Course",
    desc: "Master professional video editing tools and workflows for YouTube, Instagram, and Short-form content.",
    accent: "#00C2B8",
    highlights: [
      { icon: "🎬", label: "Editing Software" },
      { icon: "✂️", label: "Editing Skills" },
      { icon: "📱", label: "Platform Based Editing" },
      { icon: "🎞️", label: "Post Production" },
    ],
    link: "#",
  },
  {
    id: 3,
    tag: "03 — Engineering",
    title: "Full Stack Dev",
    subtitle: "Development Course",
    desc: "Learn to build full web applications from front-end to back-end with industry-ready skills.",
    accent: "#7C5CFC",
    highlights: [
      { icon: "🌐", label: "Frontend (React, HTML/CSS)" },
      { icon: "⚙️", label: "Backend (Node, Express)" },
      { icon: "🗄️", label: "Databases (SQL, MongoDB)" },
      { icon: "🚀", label: "Deployment & DevOps" },
    ],
    link: "#",
  },
  {
    id: 4,
    tag: "04 — Design",
    title: "UI/UX & Graphics",
    subtitle: "Design Course",
    desc: "Design intuitive user experiences and create visually engaging graphics using modern design principles.",
    accent: "#F5C518",
    highlights: [
      { icon: "🎨", label: "UI Design" },
      { icon: "🧠", label: "UX Principles" },
      { icon: "📐", label: "Wireframing" },
      { icon: "✏️", label: "Typography & Branding" },
    ],
    link: "#",
  },
];

const navTabs = ["Digital Marketing", "Video Editing", "Full Stack Development", "Graphics Designing", "UIUX Designing"];

// ─── HERO SECTION ─────────────────────────────────────────────────────────────
function Hero() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });
    tl.fromTo(
      titleRef.current,
      { y: 80, opacity: 0, skewY: 4 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.1, ease: "expo.out" }
    ).fromTo(
      subtitleRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "expo.out" },
      "-=0.7"
    );
  }, []);

  return (
    <section
      style={{
        minHeight: "60vh",
        background: "linear-gradient(160deg, #FFFDF7 0%, #F5F0E8 50%, #EDE4D0 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "100px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Noise texture overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          opacity: 0.035,
          pointerEvents: "none",
        }}
      />

      {/* Decorative grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating orbs */}
      {[
        { x: "10%", y: "20%", color: "#FF5C35", size: 300 },
        { x: "75%", y: "60%", color: "#7C5CFC", size: 250 },
        { x: "50%", y: "80%", color: "#00C2B8", size: 200 },
      ].map((orb, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            left: orb.x,
            top: orb.y,
            width: orb.size,
            height: orb.size,
            borderRadius: "50%",
            background: orb.color,
            filter: "blur(120px)",
            opacity: 0.12,
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.16, 0.1] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 800 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            display: "inline-block",
            padding: "6px 18px",
            border: "1px solid rgba(255,92,53,0.5)",
            borderRadius: 100,
            color: "#FF5C35",
            fontSize: 13,
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "0.12em",
            marginBottom: 28,
            background: "rgba(255,92,53,0.08)",
          }}
        >
          CODEXCONQUER · ONLINE COURSES
        </motion.div>

        <div ref={titleRef} style={{ overflow: "hidden" }}>
          <h1
            style={{
              fontFamily: "'Clash Display', 'Syne', sans-serif",
              fontSize: "clamp(42px, 7vw, 90px)",
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.0,
              margin: "0 0 20px",
              letterSpacing: "-0.03em",
            }}
          >
            Explore Our
            <br />
            <span
              style={{
                WebkitTextStroke: "2px rgba(255,255,255,0.2)",
                color: "transparent",
                fontStyle: "italic",
              }}
            >
              Online Courses
            </span>
          </h1>
        </div>

        <p
          ref={subtitleRef}
          style={{
            color: "rgba(255,255,255,0.5)",
            fontSize: "clamp(15px, 2vw, 18px)",
            fontFamily: "'DM Sans', sans-serif",
            maxWidth: 520,
            margin: "0 auto 40px",
            lineHeight: 1.7,
          }}
        >
          Learn in-demand skills with structured, industry-relevant programs designed by professionals.
        </p>

        {/* Tab Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
          {navTabs.map((tab, i) => (
            <motion.button
              key={tab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.08, duration: 0.5 }}
              whileHover={{ scale: 1.05, background: "rgba(255,255,255,0.12)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "8px 20px",
                borderRadius: 100,
                border: "1px solid rgba(255,255,255,0.15)",
                background: "rgba(255,255,255,0.06)",
                color: "rgba(255,255,255,0.7)",
                fontSize: 13,
                fontFamily: "'DM Sans', sans-serif",
                cursor: "pointer",
                letterSpacing: "0.02em",
              }}
            >
              {tab}
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── COURSE CARD ──────────────────────────────────────────────────────────────
function CourseCard({ course, index }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { y: 80, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        delay: index * 0.12,
      }
    );
  }, [index]);

  return (
    <motion.article
      ref={cardRef}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        position: "relative",
        background: hovered
          ? `linear-gradient(145deg, #141420 0%, ${course.accent}18 100%)`
          : "linear-gradient(145deg, #141420 0%, #1a1a2e 100%)",
        border: `1px solid ${hovered ? course.accent + "55" : "rgba(255,255,255,0.07)"}`,
        borderRadius: 24,
        padding: "48px 44px",
        overflow: "hidden",
        cursor: "pointer",
        transition: "border-color 0.3s, background 0.3s",
      }}
    >
      {/* Accent glow on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              top: -60,
              right: -60,
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: course.accent,
              filter: "blur(80px)",
              opacity: 0.15,
              pointerEvents: "none",
            }}
          />
        )}
      </AnimatePresence>

      {/* Index number */}
      <span
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 11,
          letterSpacing: "0.15em",
          color: course.accent,
          opacity: 0.8,
          textTransform: "uppercase",
        }}
      >
        {course.tag}
      </span>

      {/* Title */}
      <div style={{ marginTop: 16, marginBottom: 12 }}>
        <h2
          style={{
            fontFamily: "'Clash Display', 'Syne', sans-serif",
            fontSize: "clamp(28px, 3.5vw, 44px)",
            fontWeight: 700,
            color: "#fff",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            margin: 0,
          }}
        >
          {course.title}
        </h2>
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 13,
            color: course.accent,
            margin: "6px 0 0",
            letterSpacing: "0.06em",
          }}
        >
          {course.subtitle}
        </p>
      </div>

      {/* Description */}
      <p
        style={{
          color: "rgba(255,255,255,0.5)",
          fontSize: 15,
          fontFamily: "'DM Sans', sans-serif",
          lineHeight: 1.75,
          maxWidth: 500,
          margin: "0 0 36px",
        }}
      >
        {course.desc}
      </p>

      {/* Divider */}
      <div
        style={{
          height: 1,
          background: `linear-gradient(90deg, ${course.accent}44, transparent)`,
          marginBottom: 32,
        }}
      />

      {/* Highlights */}
      <div>
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 10,
            letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.3)",
            textTransform: "uppercase",
            margin: "0 0 20px",
          }}
        >
          Course Highlights
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px 24px" }}>
          {course.highlights.map((h, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={hovered ? { opacity: 1, x: 0 } : { opacity: 0.7, x: 0 }}
              transition={{ delay: i * 0.05 }}
              style={{ display: "flex", alignItems: "center", gap: 10 }}
            >
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: `${course.accent}18`,
                  border: `1px solid ${course.accent}30`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 15,
                  flexShrink: 0,
                }}
              >
                {h.icon}
              </span>
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14,
                  color: "rgba(255,255,255,0.75)",
                  fontWeight: 500,
                }}
              >
                {h.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.a
        href={course.link}
        whileHover={{ gap: 16 }}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          marginTop: 40,
          padding: "13px 28px",
          borderRadius: 100,
          background: course.accent,
          color: "#fff",
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 600,
          fontSize: 14,
          textDecoration: "none",
          letterSpacing: "0.02em",
          transition: "opacity 0.2s, transform 0.2s",
        }}
        onHoverStart={(e) => (e.target.style.opacity = 0.9)}
        onHoverEnd={(e) => (e.target.style.opacity = 1)}
      >
        View Course
        <motion.span
          animate={hovered ? { x: 4 } : { x: 0 }}
          transition={{ type: "spring", stiffness: 400 }}
          style={{ display: "inline-block" }}
        >
          →
        </motion.span>
      </motion.a>

      {/* Large decorative number */}
      <span
        style={{
          position: "absolute",
          bottom: -20,
          right: 28,
          fontFamily: "'Clash Display', 'Syne', sans-serif",
          fontSize: 160,
          fontWeight: 800,
          color: "rgba(255,255,255,0.025)",
          lineHeight: 1,
          pointerEvents: "none",
          userSelect: "none",
          letterSpacing: "-0.06em",
        }}
      >
        {String(course.id).padStart(2, "0")}
      </span>
    </motion.article>
  );
}

// ─── TICKER ───────────────────────────────────────────────────────────────────
function Ticker() {
  const items = [
    "Digital Marketing",
    "Video Editing",
    "Full Stack Development",
    "UI/UX Design",
    "Graphics Designing",
    "SEO & Analytics",
    "Content Creation",
  ];
  const repeated = [...items, ...items, ...items];

  return (
    <div
      style={{
        overflow: "hidden",
        padding: "20px 0",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        background: "rgba(255,255,255,0.02)",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-33.33%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        style={{ display: "flex", gap: 60, whiteSpace: "nowrap" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 12,
              letterSpacing: "0.15em",
              color: "rgba(255,255,255,0.25)",
              textTransform: "uppercase",
              display: "flex",
              alignItems: "center",
              gap: 60,
            }}
          >
            {item}
            <span style={{ color: "rgba(255,92,53,0.5)", fontSize: 8 }}>◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─── CTA BANNER ───────────────────────────────────────────────────────────────
function CTABanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  useEffect(() => {
    gsap.fromTo(
      ref.current,
      { opacity: 0, scale: 0.96 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      }
    );
  }, []);

  return (
    <section
      ref={ref}
      style={{
        margin: "80px 0 0",
        padding: "80px 24px",
        background: "linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 100%)",
        borderTop: "1px solid rgba(124,92,252,0.2)",
        borderBottom: "1px solid rgba(124,92,252,0.2)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.div
        style={{ y }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.18, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        css={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 50%, #7C5CFC33, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, #7C5CFC22, transparent 70%)", pointerEvents: "none" }} />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: 11,
          letterSpacing: "0.2em",
          color: "#7C5CFC",
          textTransform: "uppercase",
          margin: "0 0 16px",
        }}
      >
        Start Today
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        style={{
          fontFamily: "'Clash Display', 'Syne', sans-serif",
          fontSize: "clamp(32px, 5vw, 64px)",
          fontWeight: 700,
          color: "#fff",
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          margin: "0 0 20px",
        }}
      >
        Ready to Build
        <br />
        <span style={{ color: "#7C5CFC" }}>Your Future?</span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        style={{
          color: "rgba(255,255,255,0.45)",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 16,
          maxWidth: 440,
          margin: "0 auto 40px",
          lineHeight: 1.7,
        }}
      >
        We believe great careers are built through learning, collaboration, and real-world impact.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.04, boxShadow: "0 0 32px #7C5CFC66" }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: "14px 36px",
            borderRadius: 100,
            background: "#7C5CFC",
            color: "#fff",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 15,
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          Explore All Courses
        </motion.a>
        <motion.a
          href="#"
          whileHover={{ scale: 1.04, borderColor: "rgba(255,255,255,0.3)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: "14px 36px",
            borderRadius: 100,
            border: "1px solid rgba(255,255,255,0.15)",
            background: "transparent",
            color: "rgba(255,255,255,0.7)",
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 500,
            fontSize: 15,
            textDecoration: "none",
            display: "inline-block",
          }}
        >
          Contact Us
        </motion.a>
      </motion.div>
    </section>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function OnlineCoursesPage() {
  // Load Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#F5F0E8",
        color: "#1a1208",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <Hero />
      <Ticker />

      {/* Courses Grid */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <p
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.35)",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            What We Offer
          </p>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.03em",
              margin: 0,
            }}
          >
            Industry-Ready Programs
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 520px), 1fr))",
            gap: 28,
          }}
        >
          {courses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>
      </section>

      <CTABanner />

      {/* Footer note */}
      <div
        style={{
          textAlign: "center",
          padding: "32px 24px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <p
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: 12,
            color: "rgba(255,255,255,0.2)",
            letterSpacing: "0.08em",
            margin: 0,
          }}
        >
          © 2023–2025 CodeXConquer. All Rights Reserved.
        </p>
      </div>
    </div>
  );
}
