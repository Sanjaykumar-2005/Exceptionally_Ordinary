"use client";

import { motion, useAnimationFrame, useMotionValue, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";

// ─── Watch Face SVG ──────────────────────────────────────────────────────────
function WatchFace({
  size = 280,
  animated = true,
  variant = "hero",
}: {
  size?: number;
  animated?: boolean;
  variant?: "hero" | "card" | "ghost";
}) {
  const secVal = useMotionValue(0);
  const minVal = useMotionValue(0);
  const hrVal = useMotionValue(0);

  useAnimationFrame(() => {
    if (!animated) return;
    const now = new Date();
    const s = now.getSeconds() + now.getMilliseconds() / 1000;
    const m = now.getMinutes() + s / 60;
    const h = (now.getHours() % 12) + m / 60;
    secVal.set(s * 6);
    minVal.set(m * 6);
    hrVal.set(h * 30);
  });

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.44;
  const bezelW = size * 0.028;
  const g = `wf${size}${variant}`;

  const isGhost = variant === "ghost";
  const opacity = isGhost ? 0.07 : 1;

  const ticks = Array.from({ length: 60 }, (_, i) => {
    const ang = (i * 6 * Math.PI) / 180;
    const isHour = i % 5 === 0;
    const isBig = i % 15 === 0;
    const outerR = r - bezelW - size * 0.008;
    const len = isBig ? r * 0.11 : isHour ? r * 0.07 : r * 0.035;
    return {
      x1: cx + outerR * Math.sin(ang),
      y1: cy - outerR * Math.cos(ang),
      x2: cx + (outerR - len) * Math.sin(ang),
      y2: cy - (outerR - len) * Math.cos(ang),
      isHour, isBig,
    };
  });

  const numerals = [
    { n: "XII", a: 0 }, { n: "III", a: 90 },
    { n: "VI", a: 180 }, { n: "IX", a: 270 },
  ].map(({ n, a }) => {
    const rad = (a * Math.PI) / 180;
    const nr = r * 0.67;
    return { n, x: cx + nr * Math.sin(rad), y: cy - nr * Math.cos(rad) };
  });

  // Top / bottom strap
  const sw = size * 0.14;
  const strapTop = size * 0.045;
  const strapBottom = size * 0.955;
  const topAttach = cy - r - bezelW / 2;
  const botAttach = cy + r + bezelW / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ opacity }}
      aria-hidden={isGhost}
      aria-label={isGhost ? undefined : "CHRONOS luxury watch showing current time"}
    >
      <defs>
        {/* Dial gradient — dark centre with subtle radial depth */}
        <radialGradient id={`${g}dial`} cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#1e1b14" />
          <stop offset="55%" stopColor="#0e0d0a" />
          <stop offset="100%" stopColor="#060504" />
        </radialGradient>

        {/* Bezel gold gradient */}
        <linearGradient id={`${g}bezel`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0d060" />
          <stop offset="25%" stopColor="#c9a84c" />
          <stop offset="50%" stopColor="#8a6820" />
          <stop offset="75%" stopColor="#c9a84c" />
          <stop offset="100%" stopColor="#f0d060" />
        </linearGradient>

        {/* Outer case gradient */}
        <linearGradient id={`${g}case`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a4540" />
          <stop offset="40%" stopColor="#2a2520" />
          <stop offset="100%" stopColor="#1a1610" />
        </linearGradient>

        {/* Strap leather */}
        <linearGradient id={`${g}strap`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0a0604" />
          <stop offset="20%" stopColor="#2c1a0a" />
          <stop offset="50%" stopColor="#4a2d12" />
          <stop offset="80%" stopColor="#2c1a0a" />
          <stop offset="100%" stopColor="#0a0604" />
        </linearGradient>

        {/* Lug metal */}
        <linearGradient id={`${g}lug`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#555" />
          <stop offset="40%" stopColor="#ccc" />
          <stop offset="50%" stopColor="#eee" />
          <stop offset="60%" stopColor="#ccc" />
          <stop offset="100%" stopColor="#555" />
        </linearGradient>

        {/* Glow filter */}
        {!isGhost && (
          <filter id={`${g}glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        )}
      </defs>

      {/* ── Straps ── */}
      {variant !== "ghost" && (
        <>
          {/* Top strap */}
          <path
            d={`M ${cx - sw} ${topAttach} L ${cx - sw * 0.7} ${strapTop + size * 0.02}
                Q ${cx} ${strapTop} ${cx + sw * 0.7} ${strapTop + size * 0.02}
                L ${cx + sw} ${topAttach} Z`}
            fill={`url(#${g}strap)`}
          />
          {/* Top strap edge lines */}
          <line x1={cx - sw} y1={topAttach} x2={cx - sw * 0.7} y2={strapTop + size * 0.02}
            stroke="rgba(0,0,0,0.6)" strokeWidth={1.2} />
          <line x1={cx + sw} y1={topAttach} x2={cx + sw * 0.7} y2={strapTop + size * 0.02}
            stroke="rgba(0,0,0,0.6)" strokeWidth={1.2} />
          {/* Top strap stitching */}
          <line x1={cx - sw + size * 0.018} y1={topAttach}
            x2={cx - sw * 0.7 + size * 0.015} y2={strapTop + size * 0.03}
            stroke="rgba(201,168,76,0.35)" strokeWidth={0.8} strokeDasharray="3,2.5" />
          <line x1={cx + sw - size * 0.018} y1={topAttach}
            x2={cx + sw * 0.7 - size * 0.015} y2={strapTop + size * 0.03}
            stroke="rgba(201,168,76,0.35)" strokeWidth={0.8} strokeDasharray="3,2.5" />

          {/* Bottom strap */}
          <path
            d={`M ${cx - sw} ${botAttach} L ${cx - sw * 0.7} ${strapBottom - size * 0.02}
                Q ${cx} ${strapBottom} ${cx + sw * 0.7} ${strapBottom - size * 0.02}
                L ${cx + sw} ${botAttach} Z`}
            fill={`url(#${g}strap)`}
          />
          <line x1={cx - sw} y1={botAttach} x2={cx - sw * 0.7} y2={strapBottom - size * 0.02}
            stroke="rgba(0,0,0,0.6)" strokeWidth={1.2} />
          <line x1={cx + sw} y1={botAttach} x2={cx + sw * 0.7} y2={strapBottom - size * 0.02}
            stroke="rgba(0,0,0,0.6)" strokeWidth={1.2} />
          <line x1={cx - sw + size * 0.018} y1={botAttach}
            x2={cx - sw * 0.7 + size * 0.015} y2={strapBottom - size * 0.03}
            stroke="rgba(201,168,76,0.35)" strokeWidth={0.8} strokeDasharray="3,2.5" />
          <line x1={cx + sw - size * 0.018} y1={botAttach}
            x2={cx + sw * 0.7 - size * 0.015} y2={strapBottom - size * 0.03}
            stroke="rgba(201,168,76,0.35)" strokeWidth={0.8} strokeDasharray="3,2.5" />
          {/* Strap holes */}
          {[-1, 0, 1].map((i) => (
            <ellipse key={i}
              cx={cx} cy={strapBottom - size * 0.1 + i * size * 0.046}
              rx={size * 0.01} ry={size * 0.015}
              fill="#060402" stroke="rgba(0,0,0,0.8)" strokeWidth={0.5} />
          ))}

          {/* Metal lugs */}
          {[
            [cx - sw * 1.12, cy - r - size * 0.04],
            [cx + sw * 0.84, cy - r - size * 0.04],
            [cx - sw * 1.12, cy + r - size * 0.005],
            [cx + sw * 0.84, cy + r - size * 0.005],
          ].map(([lx, ly], i) => (
            <rect key={i} x={lx} y={ly}
              width={sw * 0.28} height={size * 0.055}
              rx={size * 0.007}
              fill={`url(#${g}lug)`} />
          ))}
        </>
      )}

      {/* ── Outer case ── */}
      <circle cx={cx} cy={cy} r={r + bezelW * 0.6}
        fill={`url(#${g}case)`} />

      {/* ── Gold bezel ── */}
      <circle cx={cx} cy={cy} r={r + bezelW * 0.15}
        fill="none" stroke={`url(#${g}bezel)`}
        strokeWidth={bezelW * 1.2} />

      {/* ── Dial face ── */}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${g}dial)`} />

      {/* Chapter ring */}
      <circle cx={cx} cy={cy} r={r * 0.92}
        fill="none" stroke="rgba(201,168,76,0.12)" strokeWidth={0.8} />
      <circle cx={cx} cy={cy} r={r * 0.86}
        fill="none" stroke="rgba(201,168,76,0.06)" strokeWidth={0.5} />

      {/* ── Tick marks ── */}
      {ticks.map((t, i) => (
        <line key={i}
          x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
          stroke={t.isBig ? "#c9a84c" : t.isHour ? "rgba(201,168,76,0.65)" : "rgba(255,255,255,0.18)"}
          strokeWidth={t.isBig ? 2.2 : t.isHour ? 1.4 : 0.7}
          strokeLinecap="round" />
      ))}

      {/* ── Roman numerals ── */}
      {numerals.map((n) => (
        <text key={n.n} x={n.x} y={n.y}
          textAnchor="middle" dominantBaseline="central"
          fill="rgba(201,168,76,0.88)"
          fontSize={size * 0.048}
          fontFamily="Cormorant Garamond, serif"
          fontWeight="600" letterSpacing="0.04em">
          {n.n}
        </text>
      ))}

      {/* ── Brand name ── */}
      <text x={cx} y={cy - r * 0.3} textAnchor="middle"
        fill="rgba(255,255,255,0.9)"
        fontSize={size * 0.057}
        fontFamily="Montserrat, sans-serif"
        fontWeight="700" letterSpacing={size * 0.025}>
        CHRONOS
      </text>
      <text x={cx} y={cy - r * 0.17} textAnchor="middle"
        fill="rgba(201,168,76,0.55)"
        fontSize={size * 0.026}
        fontFamily="Montserrat, sans-serif"
        fontWeight="300" letterSpacing={size * 0.02}>
        SWISS MADE
      </text>

      {/* Sub-dial decoration */}
      <circle cx={cx} cy={cy + r * 0.38} r={r * 0.12}
        fill="none" stroke="rgba(201,168,76,0.2)" strokeWidth={0.8} />
      <line x1={cx - r * 0.09} y1={cy + r * 0.38}
        x2={cx + r * 0.09} y2={cy + r * 0.38}
        stroke="rgba(201,168,76,0.25)" strokeWidth={0.6} />

      {/* ── Hour hand ── */}
      <motion.g style={{ rotate: hrVal, originX: `${cx}px`, originY: `${cy}px` }}>
        <rect x={cx - size * 0.008} y={cy - r * 0.5}
          width={size * 0.016} height={r * 0.62}
          rx={size * 0.005}
          fill="white" />
        <rect x={cx - size * 0.012} y={cy - r * 0.5}
          width={size * 0.024} height={r * 0.2}
          rx={size * 0.004}
          fill="white" />
      </motion.g>

      {/* ── Minute hand ── */}
      <motion.g style={{ rotate: minVal, originX: `${cx}px`, originY: `${cy}px` }}>
        <rect x={cx - size * 0.005} y={cy - r * 0.74}
          width={size * 0.01} height={r * 0.86}
          rx={size * 0.003}
          fill="white" />
        <rect x={cx - size * 0.009} y={cy - r * 0.74}
          width={size * 0.018} height={r * 0.18}
          rx={size * 0.003}
          fill="white" />
      </motion.g>

      {/* ── Second hand ── */}
      <motion.g style={{ rotate: secVal, originX: `${cx}px`, originY: `${cy}px` }}>
        <line x1={cx} y1={cy + r * 0.2}
          x2={cx} y2={cy - r * 0.82}
          stroke="#e8c84a" strokeWidth={size * 0.005} strokeLinecap="round" />
        <circle cx={cx} cy={cy + r * 0.16} r={size * 0.013} fill="#e8c84a" />
      </motion.g>

      {/* Centre jewel */}
      <circle cx={cx} cy={cy} r={size * 0.028} fill="#c9a84c" />
      <circle cx={cx} cy={cy} r={size * 0.016} fill="#0e0d0a" />
      <circle cx={cx} cy={cy} r={size * 0.007} fill="#c9a84c" />

      {/* Winding crown */}
      {variant !== "ghost" && (
        <rect x={cx + r + bezelW * 0.6} y={cy - size * 0.028}
          width={size * 0.045} height={size * 0.056}
          rx={size * 0.01}
          fill={`url(#${g}lug)`} />
      )}
    </svg>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(12,11,9,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        <span className="font-display text-xl tracking-[0.3em] gold-text">
          CHRONOS
        </span>
        <div className="hidden md:flex items-center gap-10">
          {["Collection", "Heritage", "Craft", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-[0.18em] text-white/55 hover:text-[#c9a84c] transition-colors duration-300 cursor-pointer"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400 }}
            >
              {item.toUpperCase()}
            </a>
          ))}
        </div>
        <button
          className="text-xs tracking-[0.18em] px-5 py-2.5 cursor-pointer transition-all duration-300"
          style={{
            fontFamily: "Montserrat, sans-serif",
            fontWeight: 500,
            border: "1px solid rgba(201,168,76,0.4)",
            color: "#c9a84c",
          }}
          onMouseEnter={(e) => {
            (e.target as HTMLElement).style.background = "rgba(201,168,76,0.1)";
          }}
          onMouseLeave={(e) => {
            (e.target as HTMLElement).style.background = "transparent";
          }}
        >
          BOUTIQUE
        </button>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const watchY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const watchScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 18,
        y: (e.clientY / window.innerHeight - 0.5) * 12,
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section ref={ref} className="relative flex items-center overflow-hidden" style={{ minHeight: "min(100vh, 900px)" }}>
      {/* Background gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 70% at 65% 50%, rgba(201,168,76,0.06) 0%, transparent 70%), #0c0b09",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: "linear-gradient(rgba(201,168,76,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Ghost watches background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { s: 380, x: "78%", y: "10%", ry: -20, rx: 12 },
          { s: 200, x: "5%", y: "65%", ry: 25, rx: -10 },
          { s: 150, x: "88%", y: "68%", ry: 15, rx: 20 },
        ].map((w, i) => (
          <div
            key={i}
            className="absolute"
            style={{ left: w.x, top: w.y, transform: `perspective(900px) rotateY(${w.ry}deg) rotateX(${w.rx}deg)` }}
          >
            <WatchFace size={w.s} animated={false} variant="ghost" />
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Text */}
          <div>
            <span
              className="text-xs tracking-[0.35em] mb-8 block anim-fade-up delay-1"
              style={{ color: "#c9a84c", fontFamily: "Montserrat, sans-serif", fontWeight: 400 }}
            >
              EST. MDCCCLXXII — LE BRASSUS
            </span>

            <h1
              className="font-display leading-[0.95] mb-8 anim-fade-up delay-2"
              style={{ fontSize: "clamp(3.2rem, 7vw, 6.5rem)", fontWeight: 300, letterSpacing: "-0.01em" }}
            >
              <span style={{ color: "#f0ece4" }}>Precision</span>
              <br />
              <span className="gold-text" style={{ fontStyle: "italic" }}>Beyond</span>
              <br />
              <span style={{ color: "#f0ece4" }}>Time</span>
            </h1>

            <p
              className="mb-10 max-w-md leading-relaxed anim-fade-up delay-3"
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 300,
                fontSize: "0.95rem",
                color: "rgba(240,236,228,0.55)",
                letterSpacing: "0.04em",
              }}
            >
              Every CHRONOS timepiece is crafted over 312 hours by master
              watchmakers in Le Brassus. In-house movements. Lifetime
              certification. Uncompromising precision.
            </p>

            <div className="flex flex-wrap gap-4 anim-fade-up delay-4">
              <a
                href="#collection"
                className="cursor-pointer inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.2em] transition-all duration-300"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 500,
                  background: "linear-gradient(135deg, #c9a84c, #f0d060)",
                  color: "#0c0b09",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
              >
                EXPLORE COLLECTION
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a
                href="#craft"
                className="cursor-pointer inline-flex items-center gap-3 px-8 py-4 text-sm tracking-[0.2em] transition-all duration-300"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 400,
                  border: "1px solid rgba(201,168,76,0.35)",
                  color: "rgba(240,236,228,0.8)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(201,168,76,0.7)";
                  e.currentTarget.style.color = "#c9a84c";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(201,168,76,0.35)";
                  e.currentTarget.style.color = "rgba(240,236,228,0.8)";
                }}
              >
                OUR HERITAGE
              </a>
            </div>

            {/* Stats row */}
            <div
              className="flex gap-10 mt-14 pt-10 anim-fade-in delay-5"
              style={{ borderTop: "1px solid rgba(201,168,76,0.12)" }}
            >
              {[
                { val: "150+", label: "Years of Excellence" },
                { val: "312h", label: "Per Timepiece" },
                { val: "48", label: "Master Watchmakers" },
              ].map((s) => (
                <div key={s.val}>
                  <div
                    className="font-display gold-text"
                    style={{ fontSize: "1.75rem", fontWeight: 300, lineHeight: 1 }}
                  >
                    {s.val}
                  </div>
                  <div
                    className="mt-1 text-xs tracking-[0.12em]"
                    style={{
                      fontFamily: "Montserrat, sans-serif",
                      fontWeight: 300,
                      color: "rgba(240,236,228,0.38)",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Watch */}
          <div className="flex justify-center items-center anim-fade-in delay-2">
            <motion.div
              style={{
                y: watchY,
                scale: watchScale,
                rotateY: mousePos.x,
                rotateX: -mousePos.y,
                perspective: 1000,
                transformStyle: "preserve-3d",
              }}
              className="watch-glow"
            >
              <WatchFace size={340} animated={true} variant="hero" />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0, duration: 0.5 }}
      >
        <span
          className="text-xs tracking-[0.25em]"
          style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(201,168,76,0.45)" }}
        >
          SCROLL
        </span>
        <motion.div
          className="w-px h-10 origin-top"
          style={{ background: "rgba(201,168,76,0.35)" }}
          animate={{ scaleY: [1, 0.3, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

// ─── Marquee ──────────────────────────────────────────────────────────────────
function Marquee() {
  const items = [
    "SWISS MADE", "•", "HAUTE HORLOGERIE", "•", "IN-HOUSE CALIBRE",
    "•", "CHRONOMETER CERTIFIED", "•", "SAPPHIRE CRYSTAL", "•",
    "TITANIUM CASE", "•", "LIMITED EDITION", "•",
    "SWISS MADE", "•", "HAUTE HORLOGERIE", "•", "IN-HOUSE CALIBRE",
    "•", "CHRONOMETER CERTIFIED", "•", "SAPPHIRE CRYSTAL", "•",
  ];
  return (
    <div
      className="py-4 overflow-hidden"
      style={{ borderTop: "1px solid rgba(201,168,76,0.1)", borderBottom: "1px solid rgba(201,168,76,0.1)" }}
      aria-hidden="true"
    >
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="text-xs tracking-[0.3em]"
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: item === "•" ? 700 : 300,
              color: item === "•" ? "rgba(201,168,76,0.6)" : "rgba(240,236,228,0.3)",
            }}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Collection ───────────────────────────────────────────────────────────────
const watches = [
  {
    name: "MERIDIAN I",
    ref: "CHR-001",
    movement: "Calibre 08 — 72h Power Reserve",
    desc: "Our flagship dress watch. Ultra-thin at 5.4mm, the Meridian I epitomises pure horological elegance.",
    price: "CHF 38,500",
    year: "2024",
  },
  {
    name: "SOLSTICE",
    ref: "CHR-002",
    movement: "Calibre 14 — Tourbillon",
    desc: "A sky chart on your wrist. The Solstice features a hand-painted celestial enamel dial, unique to each piece.",
    price: "CHF 124,000",
    year: "2024",
  },
  {
    name: "NOCTURNE",
    ref: "CHR-003",
    movement: "Calibre 22 — Perpetual Calendar",
    desc: "Black PVD titanium case with SuperLuminova indices. The most technical piece in the collection.",
    price: "CHF 67,000",
    year: "2023",
  },
];

function Collection() {
  return (
    <section id="collection" className="py-28 px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <span
            className="text-xs tracking-[0.35em] block mb-5"
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400, color: "#c9a84c" }}
          >
            THE COLLECTION — 2024
          </span>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)", fontWeight: 300, color: "#f0ece4", lineHeight: 1.05 }}
          >
            Exceptional
            <br />
            <span className="gold-text" style={{ fontStyle: "italic" }}>Timepieces</span>
          </h2>
        </motion.div>

        {/* Watch cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {watches.map((watch, i) => (
            <WatchCard key={watch.name} watch={watch} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WatchCard({ watch, index }: { watch: typeof watches[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="cursor-pointer group"
      style={{
        background: "rgba(255,255,255,0.022)",
        border: "1px solid rgba(201,168,76,0.1)",
        transition: "border-color 0.3s, background 0.3s",
        ...(hovered && {
          borderColor: "rgba(201,168,76,0.35)",
          background: "rgba(255,255,255,0.04)",
        }),
      }}
    >
      {/* Watch display area */}
      <div
        className="flex items-center justify-center py-10"
        style={{ background: "rgba(0,0,0,0.2)" }}
      >
        <motion.div
          animate={{
            rotateY: hovered ? 8 : 0,
            rotateX: hovered ? -4 : 0,
            scale: hovered ? 1.05 : 1,
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ perspective: 800 }}
          className={hovered ? "watch-glow" : ""}
        >
          <WatchFace size={180} animated={hovered} variant="card" />
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-7">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3
              className="tracking-[0.18em] mb-1"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: "0.82rem", color: "#f0ece4" }}
            >
              {watch.name}
            </h3>
            <span
              className="text-xs tracking-[0.12em]"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(201,168,76,0.6)" }}
            >
              {watch.ref}
            </span>
          </div>
          <span
            className="text-xs tracking-[0.08em]"
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(240,236,228,0.28)" }}
          >
            {watch.year}
          </span>
        </div>

        <div
          className="w-8 h-px mb-4"
          style={{ background: "rgba(201,168,76,0.4)" }}
        />

        <p
          className="text-xs leading-relaxed mb-5"
          style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(240,236,228,0.45)", letterSpacing: "0.04em" }}
        >
          {watch.desc}
        </p>

        <div
          className="text-xs tracking-[0.1em] mb-5"
          style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(201,168,76,0.5)" }}
        >
          {watch.movement}
        </div>

        <div className="flex items-center justify-between">
          <span
            className="font-display gold-text"
            style={{ fontSize: "1.15rem", fontWeight: 300 }}
          >
            {watch.price}
          </span>
          <motion.button
            whileHover={{ x: 4 }}
            className="text-xs tracking-[0.15em] cursor-pointer flex items-center gap-2"
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400, color: "rgba(201,168,76,0.7)" }}
          >
            ENQUIRE
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Craft Section ────────────────────────────────────────────────────────────
function Craft() {
  const features = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: "IN-HOUSE MOVEMENT",
      desc: "Every calibre is conceived, engineered, and assembled entirely within our Le Brassus manufacture.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ),
      title: "CHRONOMETER GRADE",
      desc: "Each timepiece is individually tested and certified to the most rigorous international standards.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
      title: "LIFETIME WARRANTY",
      desc: "Our commitment extends beyond the purchase. Every CHRONOS watch carries a lifetime service guarantee.",
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="3" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14" />
        </svg>
      ),
      title: "312 HOURS",
      desc: "The precise number of hours invested in hand-crafting, assembling, and testing each timepiece.",
    },
  ];

  return (
    <section id="craft" className="py-28 px-8 relative overflow-hidden">
      {/* BG accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none opacity-20"
        style={{ transform: "translateY(-50%) translateX(30%)" }}
      >
        <WatchFace size={500} animated={false} variant="ghost" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left text */}
          <motion.div
            initial={{ x: -20 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
          >
            <span
              className="text-xs tracking-[0.35em] block mb-5"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400, color: "#c9a84c" }}
            >
              THE CRAFT
            </span>
            <h2
              className="font-display mb-7"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 4rem)", fontWeight: 300, color: "#f0ece4", lineHeight: 1.08 }}
            >
              Mastery in
              <br />
              <span className="gold-text" style={{ fontStyle: "italic" }}>Every Detail</span>
            </h2>
            <p
              className="leading-relaxed mb-8"
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 300,
                fontSize: "0.9rem",
                color: "rgba(240,236,228,0.5)",
                letterSpacing: "0.04em",
                maxWidth: "42ch",
              }}
            >
              Since 1872, the CHRONOS manufacture in Le Brassus has stood as
              a temple to precision. Our master watchmakers spend years
              perfecting each discipline before they are entrusted with
              the perfect timepiece.
            </p>

            <div className="gold-line w-16 mb-8" />

            <div className="grid grid-cols-2 gap-5">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ y: 12 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="p-5"
                  style={{
                    background: "rgba(255,255,255,0.025)",
                    border: "1px solid rgba(201,168,76,0.08)",
                  }}
                >
                  <div style={{ color: "#c9a84c" }} className="mb-3">{f.icon}</div>
                  <h3
                    className="tracking-[0.12em] mb-2"
                    style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: "0.68rem", color: "#f0ece4" }}
                  >
                    {f.title}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, fontSize: "0.75rem", color: "rgba(240,236,228,0.42)", letterSpacing: "0.03em" }}
                  >
                    {f.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — large watch */}
          <motion.div
            initial={{ x: 20 }}
            whileInView={{ x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="flex justify-center"
          >
            <div
              className="watch-glow"
              style={{ transform: "perspective(900px) rotateY(-8deg) rotateX(4deg)" }}
            >
              <WatchFace size={320} animated={true} variant="hero" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Heritage Section ─────────────────────────────────────────────────────────
function Heritage() {
  const milestones = [
    { year: "1872", event: "Manufacture founded in Le Brassus, Vallée de Joux" },
    { year: "1908", event: "First in-house tourbillon movement, Calibre T01" },
    { year: "1951", event: "Royal Observatory chronometer certification record" },
    { year: "1984", event: "Ultra-thin 2.1mm movement — the world's thinnest at the time" },
    { year: "2007", event: "Perpetual calendar complication with sapphire caseback" },
    { year: "2024", event: "New era begins — The Meridian Collection" },
  ];

  return (
    <section id="heritage" className="py-28 px-8" style={{ background: "rgba(0,0,0,0.3)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span
            className="text-xs tracking-[0.35em] block mb-5"
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400, color: "#c9a84c" }}
          >
            OUR HERITAGE
          </span>
          <h2
            className="font-display"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.5rem)", fontWeight: 300, color: "#f0ece4", lineHeight: 1.05 }}
          >
            150 Years of
            <br />
            <span className="gold-text" style={{ fontStyle: "italic" }}>Unbroken Tradition</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: "linear-gradient(to bottom, transparent, rgba(201,168,76,0.3), transparent)" }}
          />
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ x: i % 2 === 0 ? -15 : 15 }}
                whileInView={{ x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`flex items-center gap-8 ${i % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? "text-right" : "text-left"}`}>
                  <div
                    className="font-display gold-text mb-1"
                    style={{ fontSize: "1.4rem", fontWeight: 300 }}
                  >
                    {m.year}
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(240,236,228,0.55)", letterSpacing: "0.03em" }}
                  >
                    {m.event}
                  </p>
                </div>
                {/* Dot */}
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0 z-10"
                  style={{ background: "#c9a84c", boxShadow: "0 0 10px rgba(201,168,76,0.5)" }}
                />
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Section ──────────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section className="py-36 px-8 relative overflow-hidden text-center">
      {/* Background watch */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: 0.04 }}
      >
        <WatchFace size={700} animated={false} variant="ghost" />
      </div>

      {/* Radial gradient */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <motion.div
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9 }}
        >
          <span
            className="text-xs tracking-[0.35em] block mb-6"
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400, color: "#c9a84c" }}
          >
            PRIVATE ACQUISITION
          </span>
          <h2
            className="font-display mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)", fontWeight: 300, color: "#f0ece4", lineHeight: 1.0 }}
          >
            Own a Piece of
            <br />
            <span className="gold-text" style={{ fontStyle: "italic" }}>Living History</span>
          </h2>
          <p
            className="mb-12 mx-auto"
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 300,
              fontSize: "0.95rem",
              color: "rgba(240,236,228,0.48)",
              letterSpacing: "0.04em",
              maxWidth: "46ch",
              lineHeight: 1.8,
            }}
          >
            Each CHRONOS watch is registered in our archive and comes with
            a signed certificate of authenticity from our Head Watchmaker.
            Viewings available at all global boutiques by appointment.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer inline-flex items-center gap-3 px-10 py-4 text-sm tracking-[0.22em]"
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 500,
                background: "linear-gradient(135deg, #c9a84c, #f0d060)",
                color: "#0c0b09",
              }}
            >
              REQUEST CATALOGUE
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer inline-flex items-center gap-3 px-10 py-4 text-sm tracking-[0.22em]"
              style={{
                fontFamily: "Montserrat, sans-serif",
                fontWeight: 400,
                border: "1px solid rgba(201,168,76,0.35)",
                color: "rgba(240,236,228,0.8)",
              }}
            >
              VISIT BOUTIQUE
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      className="py-12 px-8"
      style={{ borderTop: "1px solid rgba(201,168,76,0.1)" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          <span
            className="font-display gold-text"
            style={{ fontSize: "1.5rem", fontWeight: 300, letterSpacing: "0.3em" }}
          >
            CHRONOS
          </span>

          <div className="flex flex-wrap justify-center gap-10">
            {["Collection", "Heritage", "Craft", "Boutiques", "Press"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs tracking-[0.18em] cursor-pointer transition-colors duration-300"
                style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(240,236,228,0.3)" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#c9a84c")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(240,236,228,0.3)")}
              >
                {link.toUpperCase()}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
            {/* Instagram */}
            <a href="#" className="cursor-pointer" style={{ color: "rgba(240,236,228,0.25)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#c9a84c")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(240,236,228,0.25)")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4.5" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
            {/* Facebook */}
            <a href="#" className="cursor-pointer" style={{ color: "rgba(240,236,228,0.25)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#c9a84c")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "rgba(240,236,228,0.25)")}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div
          className="gold-line"
          style={{ opacity: 0.5 }}
        />

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs tracking-[0.12em]"
            style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(240,236,228,0.2)" }}
          >
            © MMXXIV CHRONOS MANUFACTURE S.A. — LE BRASSUS, SWITZERLAND
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Legal Notice", "Careers"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-xs cursor-pointer transition-colors duration-300"
                style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 300, color: "rgba(240,236,228,0.2)", letterSpacing: "0.08em" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#c9a84c")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "rgba(240,236,228,0.2)")}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page Root ────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <main style={{ background: "#0c0b09" }}>
      <Navbar />
      <Hero />
      <Marquee />
      <Collection />
      <Craft />
      <Heritage />
      <CTASection />
      <Footer />
    </main>
  );
}
