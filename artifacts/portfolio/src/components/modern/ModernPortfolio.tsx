import * as React from "react";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  animate,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import Lenis from "lenis";
import { Link } from "wouter";
import {
  profile,
  experience,
  education,
  skills,
  projects,
  achievements,
  certifications,
} from "@/lib/portfolio-data";

/* --------------------------------------------------------------- */
/* Palette (cream + ink + orange accent)                            */
/* --------------------------------------------------------------- */

const PAL = {
  bg: "#f4efe9",
  bgAlt: "#ebe5db",
  ink: "#0f0f0f",
  inkSoft: "#1a1a1a",
  muted: "#6b6358",
  border: "#d6cfc4",
  accent: "#ff5722",
  accentSoft: "#ffe7df",
};

/* --------------------------------------------------------------- */
/* Lenis smooth scroll                                              */
/* --------------------------------------------------------------- */

const LenisContext = createContext<Lenis | null>(null);
const useLenis = () => useContext(LenisContext);

function LenisProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
    });
    let raf = 0;
    const loop = (time: number) => {
      l.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    setLenis(l);
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      setLenis(null);
    };
  }, [reduced]);
  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}

/* --------------------------------------------------------------- */
/* Cursor follower                                                  */
/* --------------------------------------------------------------- */

function CursorBlob() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    setEnabled(true);
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);
  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-[55] mix-blend-multiply"
    >
      <div className="h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff5722]/40 blur-2xl" />
    </motion.div>
  );
}

/* --------------------------------------------------------------- */
/* Word reveal — agent4-style line-by-line clip-mask animation      */
/* --------------------------------------------------------------- */

function WordReveal({
  text,
  className = "",
  delay = 0,
  stagger = 0.06,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden align-bottom pb-[0.12em]"
          style={{ lineHeight: 1.05 }}
        >
          <motion.span
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.85,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* --------------------------------------------------------------- */
/* Rotating accent word                                             */
/* --------------------------------------------------------------- */

function RotatingWord({
  words,
  suffix = "",
  intervalMs = 2400,
}: {
  words: string[];
  suffix?: string;
  intervalMs?: number;
}) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(
      () => setI((v) => (v + 1) % words.length),
      intervalMs,
    );
    return () => clearInterval(id);
  }, [words.length, intervalMs, reduce]);
  const longest = words.reduce((a, b) => (a.length > b.length ? a : b));
  return (
    <span className="relative inline-block align-baseline overflow-hidden italic font-normal text-[#ff5722] whitespace-nowrap">
      <span aria-hidden className="invisible">
        {longest}
        {suffix}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0"
        >
          {words[i]}
          {suffix}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* --------------------------------------------------------------- */
/* Marquee strip                                                    */
/* --------------------------------------------------------------- */

function Marquee() {
  const items = [
    "Node.js",
    "PostgreSQL",
    "AWS",
    "TypeScript",
    "React",
    "Next.js",
    "Drizzle",
    "Express",
    "Available for opportunities",
    "Multi-tenant SaaS",
    "AI-assisted dev tools",
  ];
  const seq = [...items, ...items];
  return (
    <div className="overflow-hidden py-4 sm:py-6 border-y border-[#d6cfc4] bg-[#f4efe9]">
      <motion.div
        aria-hidden
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, ease: "linear", repeat: Infinity }}
        className="flex whitespace-nowrap will-change-transform"
      >
        {seq.map((t, j) => (
          <span
            key={j}
            className="flex items-center gap-6 sm:gap-10 px-4 sm:px-6 text-3xl sm:text-5xl font-bold text-[#0f0f0f] tracking-tight"
          >
            {t}
            <span className="text-[#ff5722]">★</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* --------------------------------------------------------------- */
/* Reveal helpers                                                   */
/* --------------------------------------------------------------- */

function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

function MagneticButton({
  children,
  className = "",
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(0, { stiffness: 300, damping: 20 });
  const y = useSpring(0, { stiffness: 300, damping: 20 });
  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - r.left - r.width / 2;
    const my = e.clientY - r.top - r.height / 2;
    x.set(mx * 0.25);
    y.set(my * 0.35);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      className={className}
      {...(rest as React.ComponentProps<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}

/* --------------------------------------------------------------- */
/* Sticky pill nav                                                  */
/* --------------------------------------------------------------- */

function NavBar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 40));
  }, [scrollY]);

  const sections = [
    { id: "about", label: "About" },
    { id: "work", label: "Work" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const lenis = useLenis();
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -16, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 px-3 w-[min(1180px,calc(100%-1rem))]"
    >
      <motion.nav
        animate={{
          backgroundColor: scrolled
            ? "rgba(15,15,15,1)"
            : "rgba(15,15,15,0.85)",
          backdropFilter: "blur(12px)",
          scale: scrolled ? 0.97 : 1,
        }}
        transition={{ duration: 0.3 }}
        className="flex items-center justify-between rounded-full px-2 py-2 text-white shadow-lg"
      >
        <Link
          to="/"
          className="ml-2 mr-2 font-semibold text-sm tracking-tight hover:opacity-80 transition"
        >
          SY<span className="text-[#ff5722]">.</span>
        </Link>
        <div className="hidden md:flex items-center gap-1 text-sm">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className="px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors"
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Link
            to="/ide"
            className="hidden sm:inline-block text-xs px-3 py-1.5 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
            title="Switch to IDE version"
          >
            {"</>"} IDE
          </Link>
          <a
            href="/Shekhar_Yadav_CV.pdf"
            download
            className="hidden sm:inline-block text-xs px-3 py-1.5 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
          >
            Resume
          </a>
          <button
            onClick={() => scrollTo("contact")}
            className="text-xs px-3 py-1.5 rounded-full bg-[#ff5722] hover:bg-[#ff6f3f] text-white font-medium transition-colors"
          >
            Contact
          </button>
        </div>
      </motion.nav>
    </motion.header>
  );
}

/* --------------------------------------------------------------- */
/* Hero — bento grid                                                */
/* --------------------------------------------------------------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  // Scroll-linked pill drift — agent4-style parallax exit
  const xLeft = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const xRight = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const xLeftSm = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const xRightSm = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yDrift = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const yLift = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const namePillScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const namePillY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section
      ref={ref}
      className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 overflow-hidden"
    >
      {/* Decorative outlined shapes */}
      <motion.div
        style={{ y: y1 }}
        className="hidden md:block absolute top-32 left-8 w-64 h-32 rounded-full border border-[#d6cfc4]"
      />
      <motion.div
        style={{ y: y2 }}
        className="hidden md:block absolute top-32 right-8 w-64 h-32 rounded-full border border-[#d6cfc4]"
      />
      <motion.div
        style={{ y: y1 }}
        className="hidden lg:block absolute bottom-8 left-16 w-56 h-24 rounded-full border border-[#d6cfc4]"
      />
      <motion.div
        style={{ y: y2 }}
        className="hidden lg:block absolute bottom-8 right-16 w-56 h-24 rounded-full border border-[#d6cfc4]"
      />

      <motion.div
        style={{ opacity }}
        className="relative max-w-6xl mx-auto"
      >
        {/* Name pill — centered, big, spring entrance + scroll-linked drift */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0, y: -20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 14, mass: 0.9, delay: 0.1 }}
          style={{ scale: namePillScale, y: namePillY }}
          className="flex justify-center mb-6 sm:mb-10"
        >
          <div className="inline-flex items-center bg-[#0f0f0f] text-white rounded-[3rem] px-8 sm:px-14 py-6 sm:py-10 shadow-2xl">
            <span className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight">
              {profile.name.split(" ")[0]}
            </span>
            <motion.span
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.5 }}
              className="ml-3 sm:ml-5 bg-[#ff5722] rounded-full h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 flex items-center justify-center text-white text-xl sm:text-3xl font-bold"
            >
              SY
            </motion.span>
          </div>
        </motion.div>

        {/* Bento row */}
        <div className="grid grid-cols-12 gap-3 sm:gap-4">
          {/* Stat — drifts left + down on scroll */}
          <Reveal delay={0.15} className="col-span-12 sm:col-span-7">
            <motion.div style={{ x: xLeft, y: yDrift }} className="will-change-transform">
              <div className="bg-[#ebe5db] rounded-[2rem] sm:rounded-[3rem] px-6 sm:px-10 py-6 sm:py-8 flex items-center justify-between">
                <span className="text-5xl sm:text-7xl font-bold text-[#0f0f0f] tracking-tight">
                  <Counter to={800} suffix="+" />
                </span>
                <span className="text-sm sm:text-base text-[#6b6358] text-right max-w-[10rem]">
                  DSA problems solved on Leetcode &amp; GFG.
                </span>
              </div>
            </motion.div>
          </Reveal>

          {/* Role — drifts right + up */}
          <Reveal delay={0.25} className="col-span-12 sm:col-span-5">
            <motion.div style={{ x: xRight, y: yLift }} className="h-full will-change-transform">
              <div className="h-full rounded-[2rem] sm:rounded-[3rem] border border-[#d6cfc4] px-6 sm:px-8 py-6 sm:py-8 flex items-center">
                <span className="text-lg sm:text-2xl font-medium text-[#0f0f0f] leading-snug">
                  Backend-focused full-stack engineer.
                </span>
              </div>
            </motion.div>
          </Reveal>

          {/* Avatar card — drifts left (small) */}
          <Reveal delay={0.35} className="col-span-6 sm:col-span-3">
            <motion.div style={{ x: xLeftSm }} className="h-full will-change-transform">
            <div className="rounded-[2rem] sm:rounded-[3rem] overflow-hidden aspect-[3/4] sm:aspect-auto sm:h-full bg-[#0f0f0f] relative group">
              <img
                src="/avatar.jpg"
                alt={profile.name}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white text-xs font-mono">
                @shekharryadav
              </div>
            </div>
            </motion.div>
          </Reveal>

          {/* CTA card — small downward drift */}
          <Reveal delay={0.45} className="col-span-6 sm:col-span-6">
            <motion.div style={{ y: yDrift }} className="h-full will-change-transform">
            <div className="bg-white rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-8 h-full flex flex-col justify-between gap-4 border border-[#e6e0d4]">
              <p className="text-[#0f0f0f] text-sm sm:text-base leading-relaxed">
                {profile.tagline}
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <MagneticButton
                  onClick={() => {
                    const el = document.getElementById("contact");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#ff5722] hover:bg-[#ff6f3f] text-white px-5 sm:px-6 py-3 rounded-full font-medium text-sm sm:text-base transition-colors"
                >
                  Get in touch →
                </MagneticButton>
                <a
                  href="/Shekhar_Yadav_CV.pdf"
                  download
                  className="text-xs sm:text-sm text-[#0f0f0f] underline underline-offset-4 px-3 py-2"
                >
                  Download CV
                </a>
              </div>
            </div>
            </motion.div>
          </Reveal>

          {/* Location — drifts right (small) */}
          <Reveal delay={0.55} className="col-span-12 sm:col-span-3">
            <motion.div style={{ x: xRightSm, y: yLift }} className="h-full will-change-transform">
            <div className="rounded-[2rem] sm:rounded-[3rem] border border-[#d6cfc4] px-6 py-6 h-full flex flex-col justify-center">
              <div className="text-xs uppercase tracking-widest text-[#6b6358] mb-1">
                Based in
              </div>
              <div className="text-lg sm:text-xl font-semibold text-[#0f0f0f]">
                {profile.location}
              </div>
              <div className="text-xs text-[#6b6358] mt-3">
                Currently @ Opensense Labs
              </div>
            </div>
            </motion.div>
          </Reveal>
        </div>

        {/* Scroll indicator */}
        <Reveal delay={0.8}>
          <div className="mt-12 flex justify-center">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="text-[#6b6358] text-xs font-mono tracking-widest"
            >
              SCROLL ↓
            </motion.div>
          </div>
        </Reveal>
      </motion.div>
    </section>
  );
}

/* --------------------------------------------------------------- */
/* About                                                            */
/* --------------------------------------------------------------- */

function About() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-8 scroll-mt-24">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        <div className="md:col-span-5">
          <Reveal>
            <SectionLabel>01 · About</SectionLabel>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.05] text-[#0f0f0f]">
              Building backends that <em className="italic font-normal text-[#ff5722]">scale</em>, side-projects that <RotatingWord words={["ship", "compound", "endure", "last"]} suffix="." />
            </h2>
          </Reveal>
        </div>
        <div className="md:col-span-7 space-y-5">
          <Reveal delay={0.15}>
            <p className="text-lg sm:text-xl text-[#1a1a1a] leading-relaxed">
              I'm a software developer focused on backend systems — multi-tenant SaaS, async pipelines and audit platforms — with comfortable depth across the full stack.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="text-base sm:text-lg text-[#6b6358] leading-relaxed">
              Today I'm at Opensense Labs architecting Node.js + PostgreSQL services, designing workflow orchestration for audit / FMEA platforms, and building internal AI-assisted developer tools. On the side I grind algorithms, ship small apps, and obsess over performance and clarity.
            </p>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="flex flex-wrap gap-2 pt-2">
              {["Node.js", "PostgreSQL", "AWS", "React", "Next.js", "TypeScript"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 text-sm rounded-full border border-[#d6cfc4] text-[#0f0f0f] bg-white"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Stat strip */}
      <div className="max-w-6xl mx-auto mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {[
          { v: 1, s: "+", label: "Years shipping", accent: false },
          { v: projects.length, s: "+", label: "Side projects", accent: true },
          { v: 1900, s: "+", label: "Leetcode rating", accent: false },
          { v: 440, s: "+", label: "GFG problems", accent: false },
        ].map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className={`group relative rounded-3xl p-5 sm:p-6 overflow-hidden ${
                s.accent
                  ? "bg-[#0f0f0f] text-white"
                  : "bg-[#ebe5db] text-[#0f0f0f]"
              }`}
            >
              {/* Top stripe */}
              <span
                className={`absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ${
                  s.accent ? "bg-[#ff5722]" : "bg-[#ff5722]"
                }`}
              />
              {/* Index */}
              <span
                className={`absolute top-3 right-4 text-[10px] font-mono uppercase tracking-widest ${
                  s.accent ? "text-white/40" : "text-[#6b6358]"
                }`}
              >
                0{i + 1}
              </span>
              <div
                className={`text-3xl sm:text-5xl font-bold tracking-tight ${
                  s.accent ? "text-white" : "text-[#0f0f0f]"
                }`}
              >
                <Counter to={s.v} suffix={s.s} />
              </div>
              <div
                className={`text-xs sm:text-sm mt-1 ${
                  s.accent ? "text-white/60" : "text-[#6b6358]"
                }`}
              >
                {s.label}
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0f0f0f] text-white text-xs font-mono uppercase tracking-widest">
      {children}
    </span>
  );
}

/* --------------------------------------------------------------- */
/* Work — timeline                                                  */
/* --------------------------------------------------------------- */

function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.7", "end 0.3"],
  });
  const lineH = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="work" className="py-20 sm:py-32 px-4 sm:px-8 bg-[#ebe5db] scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionLabel>02 · Experience</SectionLabel>
        </Reveal>
        <h2 className="mt-4 mb-12 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0f0f0f]">
          <WordReveal text="Where I've been shipping." />
        </h2>

        <div ref={ref} className="relative pl-6 sm:pl-10">
          {/* Track */}
          <div className="absolute left-1 sm:left-2 top-2 bottom-2 w-px bg-[#d6cfc4]" />
          <motion.div
            style={{ height: lineH }}
            className="absolute left-1 sm:left-2 top-2 w-px bg-[#ff5722]"
          />

          {experience.map((e, i) => (
            <div key={i} className="relative pb-12 last:pb-0">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="absolute -left-[5px] sm:-left-[3px] top-2 h-3 w-3 rounded-full bg-[#ff5722] ring-4 ring-[#ebe5db]"
              />
              <Reveal>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-[#e6e0d4] hover:border-[#ff5722]/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#0f0f0f] tracking-tight">
                        {e.role}
                      </h3>
                      <p className="text-base text-[#ff5722] font-medium">
                        @ {e.company} · {e.location}
                      </p>
                    </div>
                    <span className="text-xs sm:text-sm text-[#6b6358] font-mono">
                      {e.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2">
                    {e.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-[#1a1a1a] leading-relaxed text-sm sm:text-base"
                      >
                        <span className="text-[#ff5722] mt-1.5 shrink-0">●</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-5">
                    {e.stack.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 text-xs rounded-full bg-[#ebe5db] text-[#0f0f0f]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Education */}
        <Reveal delay={0.1}>
          <div className="mt-16 grid sm:grid-cols-2 gap-4">
            {education.map((ed) => (
              <div
                key={ed.institution}
                className="bg-white rounded-3xl p-6 border border-[#e6e0d4]"
              >
                <div className="text-xs uppercase tracking-widest text-[#6b6358] mb-2">
                  Education
                </div>
                <div className="font-bold text-lg text-[#0f0f0f]">
                  {ed.institution}
                </div>
                <div className="text-sm text-[#1a1a1a]">{ed.degree}</div>
                <div className="text-xs text-[#6b6358] font-mono mt-1">
                  {ed.period} · {ed.score}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
/* Skills                                                           */
/* --------------------------------------------------------------- */

function SkillsSection() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <SectionLabel>03 · Toolbox</SectionLabel>
        </Reveal>
        <h2 className="mt-4 mb-12 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#0f0f0f]">
          <WordReveal text="Things I build with." />
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {Object.entries(skills).map(([cat, items], i) => (
            <Reveal key={cat} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
                className="group relative bg-[#ebe5db] hover:bg-white rounded-3xl p-5 sm:p-6 h-full border border-transparent hover:border-[#ff5722]/40 transition-colors overflow-hidden"
              >
                {/* Decorative big index */}
                <span
                  aria-hidden
                  className="absolute -top-2 -right-1 text-6xl sm:text-7xl font-bold text-[#0f0f0f]/[0.05] group-hover:text-[#ff5722]/20 transition-colors font-mono leading-none select-none"
                >
                  0{i + 1}
                </span>
                <div className="relative">
                  <div className="text-xs uppercase tracking-widest text-[#6b6358] mb-3">
                    {cat}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((it) => (
                      <motion.span
                        key={it}
                        whileHover={{ y: -2 }}
                        className="px-2.5 py-1 text-xs sm:text-sm rounded-full bg-white text-[#0f0f0f] border border-[#d6cfc4] group-hover:border-[#ebe5db]"
                      >
                        {it}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
/* Projects                                                         */
/* --------------------------------------------------------------- */

function ProjectsSection() {
  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-8 bg-[#0f0f0f] text-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-[#0f0f0f] text-xs font-mono uppercase tracking-widest">
            04 · Projects
          </span>
        </Reveal>
        <h2 className="mt-4 mb-12 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
          <WordReveal text="Things I've shipped on the side." />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] p-6 sm:p-8 h-full transition-colors overflow-hidden"
              >
                <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#ff5722]/10 blur-3xl group-hover:bg-[#ff5722]/20 transition-all" />
                <div className="relative">
                  <div className="flex items-baseline justify-between gap-2 mb-3">
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {p.name}
                    </h3>
                    <span className="text-[#ff5722] font-mono text-sm">
                      0{i + 1}
                    </span>
                  </div>
                  <p className="text-white/80 leading-relaxed text-sm sm:text-base mb-4">
                    {p.blurb}
                  </p>
                  <ul className="space-y-1.5 mb-5">
                    {p.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex gap-2 text-white/60 text-sm leading-relaxed"
                      >
                        <span className="text-[#ff5722] shrink-0">→</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 text-xs rounded-full bg-white/5 border border-white/10 text-white/80 font-mono"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
/* Achievements + Certifications                                    */
/* --------------------------------------------------------------- */

function Wins() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Reveal>
          <div className="bg-[#ebe5db] rounded-3xl p-6 sm:p-10 h-full">
            <SectionLabel>05 · Wins</SectionLabel>
            <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-[#0f0f0f] tracking-tight mb-6">
              Milestones &amp; awards.
            </h3>
            <ul className="space-y-3">
              {achievements.map((a, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group flex items-start gap-3 text-[#1a1a1a] text-sm sm:text-base"
                >
                  <span className="mt-0.5 shrink-0 h-6 w-6 rounded-full bg-[#ff5722] text-white text-[10px] font-mono font-semibold flex items-center justify-center group-hover:scale-110 transition-transform">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="pt-0.5">{a}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#e6e0d4] h-full">
            <SectionLabel>06 · Certifications</SectionLabel>
            <h3 className="mt-4 text-3xl sm:text-4xl font-bold text-[#0f0f0f] tracking-tight mb-6">
              Always learning.
            </h3>
            <div className="space-y-3">
              {certifications.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="group flex items-center gap-4 p-3 rounded-2xl border border-[#e6e0d4] hover:border-[#ff5722]/50 hover:bg-[#faf7f1] transition-colors"
                >
                  <div className="h-12 w-12 rounded-2xl bg-[#0f0f0f] group-hover:bg-[#ff5722] text-white flex items-center justify-center font-bold text-sm shrink-0 transition-colors">
                    {c.title.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-[#0f0f0f]">
                      {c.title}
                    </div>
                    <div className="text-xs text-[#6b6358] font-mono">
                      {c.issuer} · {c.date}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
/* Contact                                                          */
/* --------------------------------------------------------------- */

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<null | { ok: boolean; msg: string }>(
    null,
  );

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        throw new Error((d as { error?: string }).error || "send failed");
      }
      setStatus({ ok: true, msg: "Message sent. I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({
        ok: false,
        msg: (err as Error).message || "Failed to send.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-32 px-4 sm:px-8 bg-[#ebe5db] scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <SectionLabel>07 · Contact</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-4 mb-3 text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#0f0f0f] leading-[1.02]">
            Let's build <em className="italic font-normal text-[#ff5722]">something</em>.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-lg text-[#6b6358] mb-10 max-w-2xl">
            Have a project, a role, or just want to say hi? Drop a note — I usually reply within a day.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <Reveal delay={0.25} className="md:col-span-2">
            <div className="space-y-4 text-sm sm:text-base">
              <ContactRow label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactRow label="Phone" value={profile.phone} href={`tel:${profile.phone}`} />
              <ContactRow label="LinkedIn" value="in/shekharryadav" href={profile.linkedin} external />
              <a
                href="/Shekhar_Yadav_CV.pdf"
                download
                className="inline-flex items-center gap-2 mt-4 px-5 py-3 rounded-full bg-[#0f0f0f] hover:bg-[#1a1a1a] text-white text-sm font-medium transition-colors"
              >
                ↓ Download resume (PDF)
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.35} className="md:col-span-3">
            <form
              onSubmit={onSubmit}
              className="bg-white rounded-3xl p-5 sm:p-7 border border-[#e6e0d4] space-y-3"
              aria-label="Contact form"
            >
              <Field
                id="contact-name"
                label="Your name"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={onChange}
                required
              />
              <Field
                id="contact-email"
                label="Email address"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={onChange}
                required
              />
              <Field
                id="contact-message"
                label="Message"
                name="message"
                placeholder="What's on your mind?"
                value={form.message}
                onChange={onChange}
                required
                textarea
              />
              <MagneticButton
                type="submit"
                disabled={submitting}
                className="w-full bg-[#ff5722] hover:bg-[#ff6f3f] disabled:opacity-60 text-white py-3 rounded-full font-medium transition-colors"
              >
                {submitting ? "Sending…" : "Send message →"}
              </MagneticButton>
              <AnimatePresence>
                {status && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`text-sm ${status.ok ? "text-[#0f7a2e]" : "text-[#cc2a1f]"}`}
                  >
                    {status.ok ? "✓" : "✗"} {status.msg}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  label,
  value,
  href,
  external,
}: {
  label: string;
  value: string;
  href: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-3 py-3 border-b border-[#d6cfc4] hover:border-[#0f0f0f] transition-colors"
    >
      <div>
        <div className="text-xs uppercase tracking-widest text-[#6b6358]">
          {label}
        </div>
        <div className="text-[#0f0f0f] font-medium break-all">{value}</div>
      </div>
      <span className="text-[#6b6358] group-hover:text-[#ff5722] group-hover:translate-x-1 transition-all">
        →
      </span>
    </a>
  );
}

function Field({
  textarea,
  label,
  id,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    textarea?: boolean;
    label: string;
    id: string;
  }) {
  const cls =
    "w-full bg-[#f4efe9] border border-[#d6cfc4] focus:border-[#ff5722] focus:ring-2 focus:ring-[#ff5722]/20 outline-none rounded-2xl px-4 py-3 text-sm text-[#0f0f0f] placeholder-[#9b9384] transition";
  return (
    <div>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          className={cls + " min-h-[120px] resize-y"}
        />
      ) : (
        <input
          id={id}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
          className={cls}
        />
      )}
    </div>
  );
}

/* --------------------------------------------------------------- */
/* Footer                                                           */
/* --------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="py-10 px-4 sm:px-8 border-t border-[#d6cfc4]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#6b6358]">
        <div className="font-mono">© {new Date().getFullYear()} Shekhar Yadav</div>
        <div className="flex items-center gap-4">
          <Link to="/ide" className="hover:text-[#0f0f0f] transition-colors">
            {"</>"} IDE version
          </Link>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0f0f0f] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------------------------------------------- */
/* Top progress bar                                                 */
/* --------------------------------------------------------------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      style={{ scaleX: w, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-[#ff5722] z-[60]"
    />
  );
}

/* --------------------------------------------------------------- */
/* Page                                                             */
/* --------------------------------------------------------------- */

export function ModernPortfolio() {
  return (
    <LenisProvider>
      <div
        className="min-h-screen font-sans antialiased"
        style={{ background: PAL.bg, color: PAL.ink }}
      >
        <CursorBlob />
        <ScrollProgress />
        <NavBar />
        <main>
          <Hero />
          <About />
          <Work />
          <SkillsSection />
          <ProjectsSection />
          <Wins />
          <Contact />
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
