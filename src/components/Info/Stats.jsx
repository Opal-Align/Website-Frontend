import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion, useInView, animate } from "framer-motion";
import marqueeLogo from "../../assets/marquee-logo.svg";
import smileExpressLogo from "../../assets/SmileExpress.svg";
import novaDentalLogo from "../../assets/NovaDental.svg";
import useHomeSlideActive from "../../hooks/useHomeSlideActive";
import useScrollContainer from "../../hooks/useScrollContainer";

const OPAL_LIGHT_GRADIENT =
  "linear-gradient(120deg, #FFFFFF 0%, #F8FAFC 30%, #F3F4F6 65%, #FFFFFF 100%)";
const OPAL_SOFT_GLOW = "rgba(255,255,255,0.28)";
/* Matches the cyan glow on the marquee / client logo hover */
const MARQUEE_GLOW = "rgba(34,211,238,0.95)";
const MARQUEE_GLOW_SOFT = "rgba(34,211,238,0.55)";
const gradientText = {
  backgroundImage: OPAL_LIGHT_GRADIENT,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

// Counting cards only — the "New Hires" card is rendered separately below
// since it never counts and behaves differently (stays at 0, pulses itself).
const stats = [
  {
    target: 1, unit: "M", prefix: "$", suffix: "+",
    label: "Recovered Revenue",
    desc: "In less than 6 months for 70+ practices.",
    glyph: "α · 001",
  },
  {
    target: 200, unit: "K",
    label: "Communications Triggered",
    desc: "Volume of texts, emails, and letters impossible to achieve by a human workforce.",
    glyph: "β · 002",
  },
  {
    target: 50, unit: "K",
    label: "Hours Saved",
    desc: "Eliminates human capital needed to accelerate revenue recovery at scale.",
    glyph: "γ · 003",
  },
];

function BookDemoButton() {
  return (
    <a
      className="st-demo-cta"
      href="https://calendly.com/opalgos/opal-connect-call"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>Book a Demo</span>
    </a>
  );
}

/* ─── Invisible-Ink (iMessage-style) ───
   Now supports an auto-reveal mode: pass `active` (tie to inView) and
   `autoRevealDelay` (seconds) to reveal automatically once the section
   is in view — timed to land right as the strikethrough finishes.
   Reveal stays sticky (no auto-hide) until `active` goes false, at
   which point it resets so it can replay next time it comes into view. */
   function InvisibleInk({ children, hideDelay = 2000, active = true, autoRevealDelay = null }) {
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [revealed, setRevealed] = useState(false);
    const particlesRef = useRef([]);
    const rafRef = useRef(null);
    const revealedRef = useRef(false);
    const hideTimerRef = useRef(null);
    const autoTimerRef = useRef(null);
    const scatteringRef = useRef(false);
    // Loop is paused whenever the section isn't active or the tab is hidden,
    // so the particle rAF doesn't burn the main thread off-screen.
    const pausedRef = useRef(active === false);
  
    const initParticles = useCallback((w, h) => {
      // Density was 1 particle / 18px² — thousands of per-frame canvas fills
      // for a subtle dust effect. /90 keeps the look while cutting ~5×.
      const count = Math.floor((w * h) / 90);
      return Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.4,
        a: Math.random() * 0.9 + 0.1,
        vx: 0,
        vy: 0,
        sx: (Math.random() - 0.5) * 6,
        sy: (Math.random() - 0.5) * 6,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 2 + 1,
        fade: 1,
      }));
    }, []);
  
    const startAnimation = useCallback(() => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;
      const ctx = canvas.getContext("2d");
  
      cancelAnimationFrame(rafRef.current);
  
      // Render every particle once, no motion (used for reduced-motion users).
      const drawStatic = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (const p of particlesRef.current) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${p.a})`;
          ctx.fill();
        }
      };
  
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) { drawStatic(); return; }
  
      // Ambient dust is cheap at 30fps; halving the frame rate halves the cost
      // and is visually indistinguishable for this effect.
      const FRAME_MS = 1000 / 30;
      let last = 0;
  
      const draw = (t) => {
        // Self-terminate when paused (off-screen) or the tab is hidden.
        if (pausedRef.current || document.hidden) return;
        if (t - last < FRAME_MS) {
          rafRef.current = requestAnimationFrame(draw);
          return;
        }
        last = t;
  
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const particles = particlesRef.current;
        let alive = 0;
  
        for (const p of particles) {
          if (scatteringRef.current) {
            p.x += p.sx;
            p.y += p.sy;
            p.fade -= 0.05; // ~0.65s scatter at 30fps (was 0.02 @ 60fps)
            if (p.fade <= 0) continue;
          } else {
            p.x += Math.sin(t * 0.003 * p.speed + p.phase) * 0.4;
            p.y += Math.cos(t * 0.003 * p.speed + p.phase + 1) * 0.3;
          }
  
          alive++;
          const flicker = scatteringRef.current
            ? p.fade
            : p.a * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.002 * p.speed + p.phase)));
  
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${flicker})`;
          ctx.fill();
        }
  
        if (alive > 0) {
          rafRef.current = requestAnimationFrame(draw);
        }
      };
  
      rafRef.current = requestAnimationFrame(draw);
    }, []);
  
    useEffect(() => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;
  
      const resize = () => {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
        if (!revealedRef.current) {
          particlesRef.current = initParticles(rect.width, rect.height);
        }
      };
  
      resize();
      window.addEventListener("resize", resize);
      if (!pausedRef.current) startAnimation();
  
      // Stop the loop when the tab is backgrounded; resume on return.
      const onVisibility = () => {
        if (document.hidden) {
          cancelAnimationFrame(rafRef.current);
        } else if (!pausedRef.current) {
          startAnimation();
        }
      };
      document.addEventListener("visibilitychange", onVisibility);
  
      return () => {
        cancelAnimationFrame(rafRef.current);
        clearTimeout(hideTimerRef.current);
        window.removeEventListener("resize", resize);
        document.removeEventListener("visibilitychange", onVisibility);
      };
    }, [initParticles, startAnimation]);
  
    const reveal = useCallback(() => {
      if (revealedRef.current) return;
      scatteringRef.current = true;
      setRevealed(true);
      revealedRef.current = true;
    }, []);
  
    const reset = useCallback(() => {
      scatteringRef.current = false;
      revealedRef.current = false;
      setRevealed(false);
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      particlesRef.current = initParticles(rect.width, rect.height);
      if (!pausedRef.current) startAnimation();
    }, [initParticles, startAnimation]);
  
    // Pause the particle loop when the section isn't active (off-screen), and
    // resume it when it comes back. This is the main main-thread saving —
    // previously the rAF ran forever once mounted, even scrolled away.
    useEffect(() => {
      const isActive = active !== false;
      pausedRef.current = !isActive;
      if (isActive) {
        startAnimation();
      } else {
        cancelAnimationFrame(rafRef.current);
      }
    }, [active, startAnimation]);
  
    // Auto-reveal driven by `active` (tie to inView) + `autoRevealDelay`.
    // Sticky: stays revealed until `active` goes false, then resets so it
    // can play again next time the section re-enters view.
    useEffect(() => {
      if (autoRevealDelay == null) return;
      if (active) {
        autoTimerRef.current = setTimeout(reveal, autoRevealDelay * 1000);
      } else {
        clearTimeout(autoTimerRef.current);
        reset();
      }
      return () => clearTimeout(autoTimerRef.current);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [active, autoRevealDelay]);
  
    const handleReveal = () => {
      clearTimeout(hideTimerRef.current);
      reveal();
    };
  
    const handleHide = () => {
      if (autoRevealDelay != null) return; // sticky mode: no hover-hide
      hideTimerRef.current = setTimeout(reset, hideDelay);
    };
  
    return (
      <span
        ref={containerRef}
        className="relative inline-block cursor-pointer"
        onClick={handleReveal}
        onMouseEnter={handleReveal}
        onMouseLeave={handleHide}
      >
        {/* Actual text */}
        <span
          className="relative z-0"
          style={{
            filter: revealed ? "blur(0px)" : "blur(10px)",
            opacity: revealed ? 1 : 0,
            ...(revealed ? gradientText : {}),
            textShadow: revealed
              ? "0 0 20px rgba(255,255,255,0.55), 0 0 44px rgba(255,255,255,0.24)"
              : "none",
            transition: revealed
              ? "filter 0.7s ease-out, opacity 0.7s ease-out, text-shadow 0.7s ease-out 0.3s"
              : "filter 0.9s ease-in 0.1s, opacity 0.9s ease-in 0.1s, text-shadow 0.4s ease-in",
          }}
        >
          {children}
        </span>
  
        {/* Particle overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            opacity: revealed ? 0 : 1,
            transition: revealed
              ? "opacity 0.7s ease-out"
              : "opacity 0.6s ease-in 0.3s",
          }}
        />
      </span>
    );
  }

/* ─── Synced pulse hook ───
   Drives the trend-line draw-in on counting cards and the flat-line
   draw-in on the New Hires card, all from a single shared heartbeat. */
function usePulse(enabled = true, period = 3600, holdDuration = 2100) {
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!enabled) {
      setActive(false);
      return;
    }
    let holdTimer;
    const fire = () => {
      setActive(true);
      holdTimer = setTimeout(() => setActive(false), holdDuration);
    };

    const initialTimer = setTimeout(fire, 800);
    const interval = setInterval(fire, period);

    return () => {
      clearTimeout(initialTimer);
      clearTimeout(holdTimer);
      clearInterval(interval);
    };
  }, [enabled, period, holdDuration]);

  return active;
}

/* ─── Trend line ───
   Draws itself in as a rising line + arrowhead each pulse, like a
   stock ticker climbing. This is the visual proof that the metric
   is still climbing — paired against FlatLine on the New Hires card,
   the contrast is the whole point: "zero new hires, everything else
   still trends up." */
function TrendArrow({ active }) {
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0"
      style={{
        width: "0.95em",
        height: "0.68em",
        marginLeft: "0.22em",
        alignSelf: "center",
        position: "relative",
        filter: `drop-shadow(0 0 6px ${MARQUEE_GLOW_SOFT})`,
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 34 24" fill="none" style={{ overflow: "visible" }}>
        {/* Rising line */}
        <motion.path
          d="M2 20 L11 11 L16 16 L27 4"
          stroke={MARQUEE_GLOW}
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            active
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={
            active
              ? { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
              : { duration: 0.3, ease: "easeIn" }
          }
        />
        {/* Arrowhead, draws in right after the line lands */}
        <motion.path
          d="M20 4 L28 4 L28 12"
          stroke={MARQUEE_GLOW}
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            active
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={
            active
              ? { duration: 0.45, delay: 0.85, ease: [0.16, 1, 0.3, 1] }
              : { duration: 0.2, ease: "easeIn" }
          }
        />
      </svg>
    </span>
  );
}

/* ─── Flat line ───
   The New Hires counterpart to TrendArrow: a static horizontal line
   that draws in at the exact same moment the other cards' lines rise.
   Same motion language, opposite direction — headcount stays flat
   while everything else climbs. */
function FlatLine({ active }) {
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0"
      style={{
        width: "0.95em",
        height: "0.68em",
        marginLeft: "0.22em",
        alignSelf: "center",
        position: "relative",
        filter: `drop-shadow(0 0 6px ${MARQUEE_GLOW_SOFT})`,
      }}
    >
      <svg width="100%" height="100%" viewBox="0 0 34 24" fill="none" style={{ overflow: "visible" }}>
        <motion.path
          d="M2 12 L28 12"
          stroke={MARQUEE_GLOW}
          strokeWidth="2.75"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            active
              ? { pathLength: 1, opacity: 1 }
              : { pathLength: 0, opacity: 0 }
          }
          transition={
            active
              ? { duration: 1.0, ease: [0.16, 1, 0.3, 1] }
              : { duration: 0.3, ease: "easeIn" }
          }
        />
        {/* Small end-cap dot instead of an arrowhead — nothing to point to, it's flat */}
        <motion.circle
          cx="28" cy="12" r="2.2"
          fill={MARQUEE_GLOW}
          initial={{ scale: 0, opacity: 0 }}
          animate={active ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={
            active
              ? { duration: 0.35, delay: 0.85, ease: [0.16, 1, 0.3, 1] }
              : { duration: 0.2, ease: "easeIn" }
          }
        />
      </svg>
    </span>
  );
}

function Counter({
  target,
  unit = "",
  prefix = "",
  suffix = "",
  inView,
  startDelay = 0,
  duration = 2.8,
  pulse = false,
  countsComplete = false,
}) {
  const valueRef = useRef(null);
  const [landed, setLanded] = useState(false);
  // Arrow only after every counter has finished counting
  const showPulse = pulse && countsComplete;

  useEffect(() => {
    if (!inView) {
      if (valueRef.current) valueRef.current.textContent = `${prefix}0${unit}${suffix}`;
      setLanded(false);
      return;
    }

    setLanded(false);
    let ctrl;
    const timer = setTimeout(() => {
      ctrl = animate(0, target, {
        duration,
        ease: "linear",
        // Avoid re-rendering the whole card on every animation frame.
        onUpdate: (v) => {
          if (valueRef.current) {
            valueRef.current.textContent = `${prefix}${Math.round(v)}${unit}${suffix}`;
          }
        },
        onComplete: () => {
          if (valueRef.current) {
            valueRef.current.textContent = `${prefix}${target}${unit}${suffix}`;
          }
          setLanded(true);
        },
      });
    }, startDelay * 1000);

    return () => {
      clearTimeout(timer);
      ctrl?.stop();
    };
  }, [inView, target, prefix, suffix, unit, startDelay, duration]);

  return (
    <div className="min-w-0 w-full">
      <motion.span
        className="font-semibold tracking-tight inline-flex items-center max-w-full"
        animate={landed ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          ...gradientText,
          fontSize: "clamp(2rem, 3.6vw, 3.25rem)",
          lineHeight: 1.05,
          whiteSpace: "nowrap",
          transformOrigin: "left center",
          filter: landed
            ? `drop-shadow(0 0 36px rgba(255,255,255,0.55)) drop-shadow(0 0 60px ${OPAL_SOFT_GLOW})`
            : `drop-shadow(0 0 24px ${OPAL_SOFT_GLOW})`,
          transition: "filter 0.5s ease-out",
        }}
      >
        <span ref={valueRef}>{prefix}0{unit}{suffix}</span>
        <TrendArrow active={showPulse} />
      </motion.span>
    </div>
  );
}

// All counters start together (no stagger) and finish a bit quicker.
const COUNTER_LOAD_DELAY = 0.35;
const COUNTER_STAGGER = 0;
const COUNT_DURATION = 2.8;
const COUNTER_END_TIME = COUNTER_LOAD_DELAY + COUNT_DURATION;

function Card({ stat, index, inView, pulse, countsComplete }) {
  const [hovered, setHovered] = useState(false);
  const startDelay = COUNTER_LOAD_DELAY + index * COUNTER_STAGGER;
  const duration = COUNT_DURATION;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 1 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      whileHover={{
        scale: 1.035,
        borderColor: "rgba(255,255,255,0.42)",
        boxShadow: "0 18px 70px rgba(255,255,255,0.12)",
      }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-[28px] border cursor-default"
      style={{
        borderColor: "rgba(255,255,255,0.1)",
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.055), rgba(255,255,255,0.018))",
        backdropFilter: "blur(10px)",
        zIndex: hovered ? 10 : 1,
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.10), transparent 36%), radial-gradient(circle at 85% 90%, rgba(255,255,255,0.08), transparent 42%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{ backgroundImage: OPAL_LIGHT_GRADIENT }}
      />

      <div className="relative z-10 p-4 md:p-6 flex flex-col gap-2 min-h-0 overflow-hidden">

        {/* Star dot */}
        <div className="absolute top-4 right-4">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundImage: OPAL_LIGHT_GRADIENT,
              boxShadow: `0 0 12px 4px ${OPAL_SOFT_GLOW}`,
            }}
          />
          {hovered && (
            <motion.div
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 5, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="absolute inset-0 rounded-full border"
              style={{ borderColor: "rgba(255,255,255,0.35)" }}
            />
          )}
        </div>

        {/* Animated number */}
        <Counter
          {...stat}
          inView={inView}
          startDelay={startDelay}
          duration={duration}
          pulse={pulse}
          countsComplete={countsComplete}
        />

        {/* Label */}
        <h4 className="text-white/90 font-semibold tracking-tight text-lg leading-tight">
          {stat.label}
        </h4>

        <div className="h-px bg-white/10" />

        {/* Description */}
        <p className="text-sm text-white/55 leading-relaxed">{stat.desc}</p>

        {/* Greek index */}
        <span className="absolute bottom-3 right-4 text-[10px] tracking-widest text-white/18 hidden md:block">
          {stat.glyph}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── New Hires card ─── stays at 0, draws a flat line in sync with
   the other cards' rising trend lines — the deliberate contrast. */
function NewHiresCard({ inView, pulse, countsComplete }) {
  const [hovered, setHovered] = useState(false);
  const showPulse = pulse && countsComplete;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 1 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      whileHover={{
        scale: 1.035,
        borderColor: "rgba(255,255,255,0.42)",
        boxShadow: "0 18px 70px rgba(255,255,255,0.12)",
      }}
      transition={{ duration: 0.6, delay: 3 * 0.12, ease: "easeOut" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-[28px] border cursor-default"
      style={{
        borderColor: "rgba(255,255,255,0.1)",
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.055), rgba(255,255,255,0.018))",
        backdropFilter: "blur(10px)",
        zIndex: hovered ? 10 : 1,
      }}
    >
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.10), transparent 36%), radial-gradient(circle at 85% 90%, rgba(255,255,255,0.08), transparent 42%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{ backgroundImage: OPAL_LIGHT_GRADIENT }}
      />

      <div className="relative z-10 p-4 md:p-6 flex flex-col gap-2 min-h-0 overflow-hidden">

        <div className="absolute top-4 right-4">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{
              backgroundImage: OPAL_LIGHT_GRADIENT,
              boxShadow: `0 0 12px 4px ${OPAL_SOFT_GLOW}`,
            }}
          />
          {hovered && (
            <motion.div
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 5, opacity: 0 }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="absolute inset-0 rounded-full border"
              style={{ borderColor: "rgba(255,255,255,0.35)" }}
            />
          )}
        </div>

        <motion.span
          className="font-semibold tracking-tight inline-flex items-center min-w-0 max-w-full overflow-hidden"
          animate={
            showPulse
              ? {
                  scale: 1.08,
                  filter:
                    "drop-shadow(0 0 36px rgba(255,255,255,0.7)) drop-shadow(0 0 60px rgba(255,255,255,0.45))",
                }
              : {
                  scale: 1,
                  filter: countsComplete
                    ? `drop-shadow(0 0 28px rgba(255,255,255,0.45)) drop-shadow(0 0 48px ${OPAL_SOFT_GLOW})`
                    : `drop-shadow(0 0 24px ${OPAL_SOFT_GLOW})`,
                }
          }
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            ...gradientText,
            fontSize: "clamp(2rem, 3.6vw, 3.25rem)",
            lineHeight: 1.05,
            whiteSpace: "nowrap",
            transformOrigin: "left center",
          }}
        >
          <span>0</span>
          <FlatLine active={showPulse} />
        </motion.span>

        <h4 className="text-white/90 font-semibold tracking-tight text-lg leading-tight">
          New Hires
        </h4>

        <div className="h-px bg-white/10" />

        <p className="text-sm text-white/55 leading-relaxed">
          Existing teams became exponentially more effective without adding headcount.
        </p>

        <span className="absolute bottom-3 right-4 text-[10px] tracking-widest text-white/18 hidden md:block">
          δ · 004
        </span>
      </div>
    </motion.div>
  );
}

/* One logo rises from below, holds, then leaves upward as the next rises. */
const CLIENT_LOGOS = [
  {
    src: marqueeLogo,
    alt: "Marquee Dental Partners",
    width: 22827,
    height: 4351,
    border: "rgba(34,211,238,0.55)",
    borderIdle: "rgba(34,211,238,0.28)",
    background: "linear-gradient(145deg, rgba(34,211,238,0.16), rgba(251,146,60,0.08))",
    backgroundIdle: "linear-gradient(145deg, rgba(34,211,238,0.08), rgba(251,146,60,0.04))",
    glow: "rgba(34,211,238,0.85)",
    glowSoft: "rgba(34,211,238,0.28)",
  },
  {
    src: smileExpressLogo,
    alt: "The Smile Express",
    width: 1620,
    height: 509,
    border: "rgba(232,185,35,0.6)",
    borderIdle: "rgba(232,185,35,0.32)",
    background: "linear-gradient(145deg, rgba(232,185,35,0.18), rgba(34,139,60,0.10))",
    backgroundIdle: "linear-gradient(145deg, rgba(232,185,35,0.09), rgba(34,139,60,0.05))",
    glow: "rgba(232,185,35,0.9)",
    glowSoft: "rgba(232,185,35,0.3)",
  },
  {
    src: novaDentalLogo,
    alt: "Nova Dental",
    width: 1948,
    height: 706,
    border: "rgba(59,130,246,0.6)",
    borderIdle: "rgba(59,130,246,0.32)",
    background: "linear-gradient(145deg, rgba(37,99,235,0.18), rgba(185,50,50,0.10))",
    backgroundIdle: "linear-gradient(145deg, rgba(37,99,235,0.09), rgba(185,50,50,0.05))",
    glow: "rgba(59,130,246,0.9)",
    glowSoft: "rgba(59,130,246,0.3)",
  },
];
const CLIENT_LOGO_HOLD_MS = 2800;

/* ─── Client attribution pill — logos cycle vertically, each with its own gradient ─── */
function ClientBadge({ defaultActive = false, playing = false }) {
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(defaultActive);
  const [index, setIndex] = useState(0);
  const [reduceMotion] = useState(
    () => typeof window !== "undefined"
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const isOn = hovered || active;
  const logo = CLIENT_LOGOS[index];

  useEffect(() => {
    if (reduceMotion || !playing) {
      setIndex(0);
      return undefined;
    }
    setIndex(0);
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % CLIENT_LOGOS.length);
    }, CLIENT_LOGO_HOLD_MS);
    return () => clearInterval(id);
  }, [reduceMotion, playing]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setActive((prev) => !prev)}
      className="flex items-center gap-4 px-7 py-4 rounded-full border transition-all duration-500 cursor-pointer"
      style={{
        borderColor: isOn ? logo.border : logo.borderIdle,
        background: isOn ? logo.background : logo.backgroundIdle,
        backdropFilter: "blur(10px)",
        boxShadow: isOn
          ? `0 0 40px ${logo.glowSoft}, 0 0 80px ${logo.glowSoft}`
          : `0 0 26px ${logo.glowSoft}`,
        transform: isOn ? "translateY(-1px)" : "translateY(0)",
      }}
    >
      <div className="st-logo-window" aria-live="off">
        <AnimatePresence initial={false}>
          <motion.img
            key={logo.alt}
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="st-logo-img"
            initial={reduceMotion ? false : { y: "120%", x: "-50%", opacity: 0 }}
            animate={{ y: "0%", x: "-50%", opacity: 1 }}
            exit={reduceMotion
              ? { opacity: 0, x: "-50%" }
              : { y: "-120%", x: "-50%", opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{
              filter: isOn
                ? `drop-shadow(0 0 12px ${logo.glow}) drop-shadow(0 0 24px ${logo.glowSoft})`
                : `drop-shadow(0 0 8px ${logo.glowSoft})`,
            }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}

const stSectionStyle = {
  backgroundColor: "#0a0a0a",
  height: "100%",
  minHeight: "100%",
  maxHeight: "100%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "clamp(28px, 4vh, 56px) 0",
  boxSizing: "border-box",
  scrollMarginTop: "var(--page-nav-h, 80px)",
  overflow: "hidden",
};

function StStyles() {
  return (
    <style>{`
      .st-demo-cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 12px 26px;
        border-radius: 999px;
        border: 1px solid transparent;
        background:
          linear-gradient(#0a0a0a, #0a0a0a) padding-box,
          ${OPAL_LIGHT_GRADIENT} border-box;
        font-family: inherit;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        text-decoration: none;
        cursor: pointer;
        box-shadow: 0 0 22px rgba(255,255,255,0.45), 0 0 48px rgba(255,255,255,0.22);
        animation: stCtaGlow 2.6s ease-in-out infinite;
      }
      @keyframes stCtaGlow {
        0%, 100% { box-shadow: 0 0 18px rgba(255,255,255,0.35), 0 0 42px rgba(255,255,255,0.16); }
        50% { box-shadow: 0 0 36px rgba(255,255,255,0.75), 0 0 80px rgba(255,255,255,0.38); }
      }
      .st-demo-cta span {
        background-image: ${OPAL_LIGHT_GRADIENT};
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .st-demo-cta:hover {
        animation: none;
        box-shadow: 0 0 40px rgba(255,255,255,0.85), 0 0 90px rgba(255,255,255,0.42);
      }
      .st-demo-cta:focus-visible {
        outline: 2px solid rgba(255,255,255,0.7);
        outline-offset: 3px;
      }
      .st-logo-window {
        position: relative;
        overflow: hidden;
        width: min(360px, 60vw);
        height: clamp(44px, 7vh, 68px);
        flex-shrink: 0;
      }
      .st-logo-img {
        position: absolute;
        left: 50%;
        top: 0;
        height: 100%;
        width: auto;
        max-width: 100%;
        object-fit: contain;
        pointer-events: none;
      }
      @media (prefers-reduced-motion: reduce) {
        .st-demo-cta { animation: none; }
      }

      .st-header {
        text-align: center;
        flex-shrink: 0;
        margin-bottom: clamp(20px, 3vh, 36px);
        width: 100%;
        padding: 0 clamp(16px, 3vw, 52px);
        box-sizing: border-box;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        font-weight: 300;
      }
      .st-heading {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: clamp(8px, 1.2vh, 14px);
      }
      .st-hl-bold {
        display: block;
        font-size: var(--page-hl-bold-size);
        font-weight: var(--page-hl-bold-weight);
        letter-spacing: var(--page-hl-bold-tracking);
        color: var(--page-hl-bold-color);
        line-height: var(--page-hl-bold-lh);
        white-space: nowrap;
      }
      @media (max-width: 600px) {
        .st-section { padding: 24px 0 32px !important; }
        .st-header { margin-bottom: 16px; padding: 0 14px; }
      }

      /* Mobile metrics — vertical stack, compact heights to fit one view */
      @media (max-width: 767px) {
        .st-metrics-fit {
          justify-content: flex-start !important;
          padding: 8px 0 6px !important;
          overflow: hidden !important;
        }
        /* Wrap fills the section's flex space */
        .st-metrics-fit .st-metrics-wrap {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          padding: 0 14px;
          height: auto;
        }
        /* Lightened logo strip between card groups */
        .st-metrics-fit .st-metrics-badge-mid {
          flex-shrink: 0;
          padding: 8px 0;
        }
        .st-metrics-fit .st-metrics-badge-mid > div {
          padding: 8px 20px !important;
          gap: 8px !important;
        }
        .st-metrics-fit .st-logo-window {
          width: 230px;
          height: 40px;
        }
        /* Each card group takes equal share of remaining height */
        .st-metrics-fit .st-metrics-top-cards,
        .st-metrics-fit .st-metrics-bot-cards {
          flex: 1;
          min-height: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .st-metrics-fit .st-metrics-top-cards > *,
        .st-metrics-fit .st-metrics-bot-cards > * {
          flex: 1 1 0;
          min-height: 0;
          border-radius: 14px !important;
        }
        /* Card inner padding */
        .st-metrics-fit .st-metrics-top-cards .relative.z-10,
        .st-metrics-fit .st-metrics-bot-cards .relative.z-10 {
          padding: 8px 12px !important;
          gap: 3px !important;
          height: 100%;
          justify-content: center;
        }
        /* Star dot */
        .st-metrics-fit .st-metrics-top-cards .absolute.top-4.right-4,
        .st-metrics-fit .st-metrics-bot-cards .absolute.top-4.right-4 {
          top: 6px !important;
          right: 8px !important;
        }
        .st-metrics-fit .st-metrics-top-cards .absolute.top-4.right-4 > div,
        .st-metrics-fit .st-metrics-bot-cards .absolute.top-4.right-4 > div {
          width: 4px !important;
          height: 4px !important;
        }
        /* Counter — bigger */
        .st-metrics-fit .st-metrics-top-cards .font-semibold.tracking-tight.inline-flex,
        .st-metrics-fit .st-metrics-bot-cards .font-semibold.tracking-tight.inline-flex {
          font-size: 1.65rem !important;
        }
        /* Label */
        .st-metrics-fit .st-metrics-top-cards h4,
        .st-metrics-fit .st-metrics-bot-cards h4 {
          font-size: 16px !important;
          line-height: 1.2 !important;
        }
        .st-metrics-fit .st-metrics-top-cards .h-px,
        .st-metrics-fit .st-metrics-bot-cards .h-px {
          margin: 1px 0 !important;
        }
        /* Description — 2-line clamp, bigger than before */
        .st-metrics-fit .st-metrics-top-cards p.text-sm,
        .st-metrics-fit .st-metrics-bot-cards p.text-sm {
          font-size: 14px !important;
          line-height: 1.3 !important;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .st-metrics-fit .st-metrics-foot {
          flex-shrink: 0;
          margin-top: 5px !important;
          padding-top: 5px !important;
        }
        .st-metrics-fit .st-metrics-foot span {
          font-size: 7.5px;
          letter-spacing: 0.14em;
        }
      }
    `}</style>
  );
}

/** Slide 1 — Book a Demo (nav #impact) — mobile only. */
export function ImpactNarrative() {
  const ref = useRef(null);
  const containerCtx = useScrollContainer();
  const inView = useInView(ref, {
    once: false,
    margin: "-80px",
    root: containerCtx,
  });
  const slideActive = useHomeSlideActive(ref);
  const inkActive = inView && slideActive;

  return (
    <div id="impact" className="relative st-section" style={stSectionStyle}>
      <div
        ref={ref}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center justify-center text-center"
      >
        <header className="st-header">
          <div className="st-heading">
            <motion.span
              className="st-hl-bold"
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              OPAL IN ACTION
            </motion.span>
          </div>
        </header>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex w-full flex-col items-center gap-6"
        >
          <BookDemoButton />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white/45 leading-tight text-center">
            We deliver <InvisibleInk active={inkActive} autoRevealDelay={1.4}>Realtime Operational Impact</InvisibleInk>.
          </h2>
        </motion.div>
      </div>
      <StStyles />
    </div>
  );
}

/** Slide 2 — stats grid — MOBILE ONLY, unchanged. */
export function ImpactMetrics() {
  const ref = useRef(null);
  const containerCtx = useScrollContainer();
  const inView = useInView(ref, {
    once: false,
    margin: "-80px",
    root: containerCtx,
  });
  const slideActive = useHomeSlideActive(ref);
  const shouldAnimate = inView && slideActive;
  const pulse = usePulse(shouldAnimate);
  const [countsComplete, setCountsComplete] = useState(false);

  useEffect(() => {
    if (!shouldAnimate) {
      setCountsComplete(false);
      return;
    }
    const timer = setTimeout(
      () => setCountsComplete(true),
      COUNTER_END_TIME * 1000,
    );
    return () => clearTimeout(timer);
  }, [shouldAnimate]);

  return (
    <div className="relative st-section st-metrics-fit" style={stSectionStyle}>
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto w-full st-metrics-wrap px-4 sm:px-6 lg:px-8">

        {/* Top 2 stat cards */}
        <div className="st-metrics-top-cards">
          <Card stat={stats[0]} index={0} inView={shouldAnimate} pulse={pulse} countsComplete={countsComplete} />
          <Card stat={stats[1]} index={1} inView={shouldAnimate} pulse={pulse} countsComplete={countsComplete} />
        </div>

        {/* Lightened client logo sandwiched between card groups */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={shouldAnimate ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="st-metrics-badge-mid flex items-center justify-center"
        >
          <ClientBadge defaultActive={true} playing={shouldAnimate} />
        </motion.div>

        {/* Bottom 2 stat cards */}
        <div className="st-metrics-bot-cards">
          <Card stat={stats[2]} index={2} inView={shouldAnimate} pulse={pulse} countsComplete={countsComplete} />
          <NewHiresCard inView={shouldAnimate} pulse={pulse} countsComplete={countsComplete} />
        </div>

       
      </div>
      <StStyles />
    </div>
  );
}

/** Desktop — full impact section in one viewport.
    Heading, client logo, stat boxes, then Book a Demo. */
export default function Processes() {
  const ref = useRef(null);
  const containerCtx = useScrollContainer();
  const inView = useInView(ref, {
    once: false,
    margin: "-80px",
    root: containerCtx,
  });
  const slideActive = useHomeSlideActive(ref);
  const inkActive = inView && slideActive;
  const pulse = usePulse(inkActive);
  const [countsComplete, setCountsComplete] = useState(false);

  useEffect(() => {
    if (!inkActive) {
      setCountsComplete(false);
      return;
    }
    const timer = setTimeout(
      () => setCountsComplete(true),
      COUNTER_END_TIME * 1000,
    );
    return () => clearTimeout(timer);
  }, [inkActive]);

  return (
    <div id="impact" className="relative st-section" style={stSectionStyle}>
      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

        {/* 1. Heading — "gOS in Action" is now the section's single heading */}
        <header className="st-header">
          <div className="st-heading">
            <motion.span
              className="st-hl-bold"
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              animate={inkActive ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              OPAL IN ACTION
            </motion.span>
          </div>
        </header>

        {/* 2. Client logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inkActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex items-center gap-4 mb-6 md:mb-7"
        >
          <div
            className="flex-1 h-px"
            style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.15))" }}
          />
          <ClientBadge playing={inkActive} />
          <div
            className="flex-1 h-px"
            style={{ background: "linear-gradient(to left, transparent, rgba(255,255,255,0.15))" }}
          />
        </motion.div>

        {/* 3. Stat boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((stat, i) => (
            <Card key={i} stat={stat} index={i} inView={inkActive} pulse={pulse} countsComplete={countsComplete} />
          ))}
          <NewHiresCard inView={inkActive} pulse={pulse} countsComplete={countsComplete} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inkActive ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-10 flex flex-col items-center gap-6 md:mt-14"
        >
          <BookDemoButton />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-white/45 leading-tight text-center">
            We deliver <InvisibleInk active={inkActive} autoRevealDelay={COUNTER_END_TIME + 0.7}>Realtime Operational Impact</InvisibleInk>.
          </h2>
        </motion.div>

      </div>
      <StStyles />
    </div>
  );
}