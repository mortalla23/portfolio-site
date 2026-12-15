import { useEffect, useRef, useState } from "react";
import "./portfolio.css";
import {
  CV_URL, CV_NAME, CONTACT, SECTIONS, NAV_LABELS, ROLES, STATS, PILLARS,
  EXPERIENCES, FEATURED_PROJECTS, OTHER_PROJECTS, SKILL_GROUPS, EDUCATION, ASSETS,
} from "./data";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ─────────────────────────────────────────────
//  PETITS UTILITAIRES
// ─────────────────────────────────────────────

/** Rend le texte avec **gras** et *italique*. */
function Rich({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**")) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.startsWith("*")) return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
}

/** Met à jour --mx/--my sur l'élément survolé (effet « spotlight »). */
const spotlight = (e) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
};

/** Bouton « magnétique » qui suit légèrement le curseur. */
const magnet = (e) => {
  if (prefersReducedMotion()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left - r.width / 2) * 0.22;
  const y = (e.clientY - r.top - r.height / 2) * 0.32;
  el.style.transform = `translate(${x}px, ${y}px)`;
};
const unmagnet = (e) => { e.currentTarget.style.transform = ""; };

/** Inclinaison 3D légère d'une carte. */
const tilt = (e) => {
  spotlight(e);
  if (prefersReducedMotion()) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
  el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
};
const untilt = (e) => { e.currentTarget.style.transform = ""; };

function Icon({ name, size = 22 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  switch (name) {
    case "flow":
      return <svg {...common}><circle cx="5" cy="6" r="2.5" /><circle cx="19" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><path d="M7.5 6h9M6.3 8.2l4.4 7.6M17.7 8.2l-4.4 7.6" /></svg>;
    case "layers":
      return <svg {...common}><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 13 9 5 9-5" /><path d="m3 17.5 9 5 9-5" opacity=".5" /></svg>;
    case "chip":
      return <svg {...common}><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" rx="1" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></svg>;
    case "mail":
      return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>;
    case "linkedin":
      return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>;
    case "github":
      return <svg {...common}><path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>;
    case "phone":
      return <svg {...common}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
    case "download":
      return <svg {...common}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>;
    case "arrow":
      return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case "external":
      return <svg {...common}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>;
    case "copy":
      return <svg {...common}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h8" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12 5 5 9-10" /></svg>;
    case "sun":
      return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
    case "moon":
      return <svg {...common}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>;
    case "pin":
      return <svg {...common}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
    default:
      return null;
  }
}

// ─────────────────────────────────────────────
//  HOOKS
// ─────────────────────────────────────────────

/** Ajoute .is-in aux éléments [data-reveal] quand ils entrent à l'écran. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (prefersReducedMotion()) { els.forEach((el) => el.classList.add("is-in")); return; }
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); obs.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

function CountUp({ value, suffix = "", duration = 1600 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) { setN(value); return; }
    let raf;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      const t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        setN(Math.round((1 - Math.pow(1 - p, 4)) * value));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    obs.observe(el);
    return () => { obs.disconnect(); cancelAnimationFrame(raf); };
  }, [value, duration]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function useTypewriter(words) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let wi = 0, ci = words[0].length, del = true, t;
    const tick = () => {
      const w = words[wi];
      if (del) {
        ci -= 1;
        setText(w.slice(0, ci));
        if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
        t = setTimeout(tick, 28);
      } else {
        const nw = words[wi];
        ci += 1;
        setText(nw.slice(0, ci));
        if (ci === nw.length) { del = true; t = setTimeout(tick, 2400); return; }
        t = setTimeout(tick, 55);
      }
    };
    t = setTimeout(tick, 3200);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

// ─────────────────────────────────────────────
//  HERO CANVAS : un bus d'événements vivant
// ─────────────────────────────────────────────

const NODES = [
  { id: "api",   label: "REST API",   x: 0.60, y: 0.22 },
  { id: "grpc",  label: "gRPC",       x: 0.84, y: 0.16 },
  { id: "mq",    label: "RabbitMQ",   x: 0.73, y: 0.46 },
  { id: "alarm", label: "Alarms",     x: 0.93, y: 0.42 },
  { id: "iot",   label: "LoRaWAN",    x: 0.56, y: 0.66 },
  { id: "k8s",   label: "Kubernetes", x: 0.82, y: 0.74 },
  { id: "db",    label: "MongoDB",    x: 0.66, y: 0.90 },
  { id: "can",   label: "CAN bus",    x: 0.96, y: 0.88 },
];
const EDGES = [
  ["api", "mq"], ["grpc", "mq"], ["mq", "alarm"], ["iot", "mq"], ["mq", "k8s"],
  ["api", "grpc"], ["k8s", "db"], ["iot", "db"], ["k8s", "can"], ["alarm", "k8s"],
];
const PACKET_COLORS = ["#818cf8", "#a78bfa", "#22d3ee", "#34d399"];

function HeroCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = prefersReducedMotion();
    let w = 0, h = 0, dpr = 1, raf, running = true;
    const mouse = { x: -9999, y: -9999, px: 0, py: 0 };
    const packets = [];
    const dust = Array.from({ length: 60 }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + 0.3,
      vx: (Math.random() - 0.5) * 0.00012, vy: -Math.random() * 0.00018 - 0.00004,
      a: Math.random() * 0.5 + 0.15,
    }));
    let lastSpawn = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pos = (n) => {
      const mobile = w < 900;
      const nx = mobile ? ((n.x - 0.56) / 0.4) * 0.8 + 0.1 : n.x;
      const ny = mobile ? 0.08 + n.y * 0.86 : n.y;
      return { x: nx * w + mouse.px * (n.y - 0.5) * 18, y: ny * h + mouse.py * (n.x - 0.5) * 18 };
    };
    const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

    const spawn = () => {
      const [a, b] = EDGES[(Math.random() * EDGES.length) | 0];
      const fwd = Math.random() > 0.35;
      packets.push({
        from: fwd ? a : b, to: fwd ? b : a, t: 0,
        speed: 0.004 + Math.random() * 0.006,
        color: PACKET_COLORS[(Math.random() * PACKET_COLORS.length) | 0],
      });
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, w, h);
      mouse.px += ((mouse.x / (w || 1) - 0.5) - mouse.px) * 0.05;
      mouse.py += ((mouse.y / (h || 1) - 0.5) - mouse.py) * 0.05;
      if (mouse.x < -1000) { mouse.px *= 0.95; mouse.py *= 0.95; }

      // poussière
      for (const d of dust) {
        if (!reduced) { d.x += d.vx; d.y += d.vy; if (d.y < -0.02) { d.y = 1.02; d.x = Math.random(); } }
        ctx.fillStyle = `rgba(165,180,252,${d.a * 0.6})`;
        ctx.beginPath(); ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2); ctx.fill();
      }

      // liens
      for (const [a, b] of EDGES) {
        const p = pos(byId[a]), q = pos(byId[b]);
        const g = ctx.createLinearGradient(p.x, p.y, q.x, q.y);
        g.addColorStop(0, "rgba(99,102,241,.28)");
        g.addColorStop(1, "rgba(34,211,238,.18)");
        ctx.strokeStyle = g; ctx.lineWidth = 1;
        ctx.setLineDash([3, 6]);
        ctx.lineDashOffset = reduced ? 0 : -now / 60;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
      ctx.setLineDash([]);

      // paquets (événements)
      if (!reduced && now - lastSpawn > 260 && packets.length < 26) { spawn(); lastSpawn = now; }
      for (let i = packets.length - 1; i >= 0; i--) {
        const k = packets[i];
        k.t += k.speed;
        if (k.t >= 1) { packets.splice(i, 1); continue; }
        const p = pos(byId[k.from]), q = pos(byId[k.to]);
        const x = p.x + (q.x - p.x) * k.t, y = p.y + (q.y - p.y) * k.t;
        const tx = p.x + (q.x - p.x) * Math.max(0, k.t - 0.08), ty = p.y + (q.y - p.y) * Math.max(0, k.t - 0.08);
        const tg = ctx.createLinearGradient(tx, ty, x, y);
        tg.addColorStop(0, "transparent"); tg.addColorStop(1, k.color);
        ctx.strokeStyle = tg; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        ctx.shadowColor = k.color; ctx.shadowBlur = 14;
        ctx.fillStyle = k.color;
        ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;
      }

      // nœuds
      const light = document.documentElement.getAttribute("data-theme") === "light";
      ctx.font = "500 11px 'JetBrains Mono', monospace";
      ctx.textBaseline = "middle";
      for (const n of NODES) {
        const p = pos(n);
        if (w < 900) {
          // Sur mobile : simples points lumineux, pas d'étiquettes sur le texte
          ctx.shadowColor = "rgba(99,102,241,.9)"; ctx.shadowBlur = 12;
          ctx.fillStyle = "rgba(129,140,248,.9)";
          ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
          continue;
        }
        const dist = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        const hot = Math.max(0, 1 - dist / 180);
        const pulse = reduced ? 0 : (Math.sin(now / 700 + n.x * 10) + 1) / 2;
        const tw = ctx.measureText(n.label).width;
        const bw = tw + 26, bh = 26;
        const bx = p.x - bw / 2, by = p.y - bh / 2;

        ctx.shadowColor = light ? "rgba(99,102,241,.35)" : "rgba(99,102,241,.9)";
        ctx.shadowBlur = 10 + hot * 24 + pulse * 6;
        ctx.fillStyle = light ? "rgba(255,255,255,.92)" : "rgba(10,16,32,.82)";
        ctx.strokeStyle = `rgba(129,140,248,${0.35 + hot * 0.6})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.fillStyle = `rgba(52,211,153,${0.6 + pulse * 0.4})`;
        ctx.beginPath(); ctx.arc(bx + 10, p.y, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = light ? `rgba(30,27,75,${0.75 + hot * 0.25})` : `rgba(226,232,240,${0.72 + hot * 0.28})`;
        ctx.fillText(n.label, bx + 18, p.y + 0.5);
      }

      if (running && !reduced) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    // Pause quand le hero n'est plus visible (économie CPU / batterie)
    const vis = new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting;
      if (running && !was && !reduced) raf = requestAnimationFrame(draw);
    });

    resize();
    vis.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      vis.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}

// ─────────────────────────────────────────────
//  ÉCRAN DE DÉMARRAGE (une fois par session)
// ─────────────────────────────────────────────

const BOOT_LINES = [
  "$ docker compose up portfolio",
  "✔ container  rabbitmq      started",
  "✔ container  api-gateway   started",
  "✔ container  mor-talla     healthy",
];

function Boot({ onDone }) {
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  useEffect(() => {
    const timers = BOOT_LINES.map((_, i) => setTimeout(() => setStep(i + 1), 180 + i * 230));
    timers.push(setTimeout(() => setLeaving(true), 180 + BOOT_LINES.length * 230 + 250));
    timers.push(setTimeout(() => doneRef.current(), 180 + BOOT_LINES.length * 230 + 850));
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <div className={`boot${leaving ? " boot-out" : ""}`} aria-hidden="true">
      <div className="boot-term">
        {BOOT_LINES.slice(0, step).map((l, i) => (
          <div key={i} className={i === 0 ? "boot-cmd" : "boot-ok"}>{l}</div>
        ))}
        <span className="boot-caret" />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
//  PAGE
// ─────────────────────────────────────────────

export default function Portfolio() {
  const [active, setActive] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = typeof localStorage !== "undefined" && localStorage.getItem("theme");
    return saved ? saved === "dark" : true;
  });
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [booting, setBooting] = useState(() => {
    if (prefersReducedMotion()) return false;
    try { return !sessionStorage.getItem("booted"); } catch { return false; }
  });
  const progressRef = useRef(null);
  const tlRef = useRef(null);
  const glowRef = useRef(null);
  const role = useTypewriter(ROLES);

  useReveal();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    try { localStorage.setItem("theme", isDark ? "dark" : "light"); } catch { /* ignoré */ }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.classList.toggle("is-booting", booting);
    if (!booting) { try { sessionStorage.setItem("booted", "1"); } catch { /* ignoré */ } }
  }, [booting]);

  // Barre de progression, ombre de la nav, ligne de la timeline
  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const tot = document.documentElement.scrollHeight - window.innerHeight;
      const p = tot > 0 ? window.scrollY / tot : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 24);
      const tl = tlRef.current;
      if (tl) {
        const r = tl.getBoundingClientRect();
        const fill = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
        tl.style.setProperty("--fill", fill.toFixed(3));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  // Section active
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => { const el = document.getElementById(s); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  // Halo qui suit le curseur
  useEffect(() => {
    if (prefersReducedMotion() || window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0, y = 0, cx = 0, cy = 0, raf;
    const move = (e) => { x = e.clientX; y = e.clientY; };
    const loop = () => {
      cx += (x - cx) * 0.12; cy += (y - cy) * 0.12;
      if (glowRef.current) glowRef.current.style.transform = `translate(${cx - 300}px, ${cy - 300}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    setMenuOpen(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  const name = "Mor Talla";

  return (
    <>
      {booting && <Boot onDone={() => setBooting(false)} />}

      <a className="skip" href="#about">Aller au contenu</a>
      <div className="noise" aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="progress" ref={progressRef} aria-hidden="true" />

      {/* ── Points latéraux ── */}
      <nav className="side-dots" aria-label="Sections">
        {SECTIONS.map((s) => (
          <button key={s} className={`side-dot${active === s ? " on" : ""}`} onClick={() => goto(s)} aria-label={NAV_LABELS[s]}>
            <span className="side-dot-label">{NAV_LABELS[s]}</span>
          </button>
        ))}
      </nav>

      {/* ── Navigation ── */}
      <header className={`topnav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-wrap">
          <button className="nav-logo" onClick={() => goto("hero")} aria-label="Retour en haut">
            <span className="logo-mark">MT</span>
            <span className="logo-text">mor<em>.</em>talla</span>
          </button>
          <nav className={`nav-list${menuOpen ? " open" : ""}`} aria-label="Navigation principale">
            {SECTIONS.filter((s) => s !== "hero").map((s) => (
              <button key={s} className={`nav-btn${active === s ? " active" : ""}`} onClick={() => goto(s)}>
                {NAV_LABELS[s]}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="icon-btn" onClick={() => setIsDark((d) => !d)}
              aria-label={isDark ? "Passer en mode clair" : "Passer en mode sombre"}>
              <span className={`t-icon${isDark ? " show" : ""}`}><Icon name="moon" size={18} /></span>
              <span className={`t-icon${!isDark ? " show" : ""}`}><Icon name="sun" size={18} /></span>
            </button>
            <a className="nav-cv" href={CV_URL} download={CV_NAME}>
              <Icon name="download" size={15} /> CV
            </a>
            <button className={`burger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu" aria-expanded={menuOpen}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ── HERO ── */}
        <section id="hero" className="hero">
          <div className="hero-bg" aria-hidden="true">
            <img src="/media/hero-network.webp" alt="" className="hero-img" fetchpriority="high" />
            <div className="hero-grid" />
            <div className="hero-fade" />
          </div>
          <HeroCanvas />

          <div className="hero-inner">
            <div className="hero-copy">
              <div className="hero-chip hero-in" style={{ "--d": "0ms" }}>
                <span className="pulse-dot" />
                Ouvert à un CDI · Ingénieur logiciel / Architecte solution junior
              </div>

              <h1 className="hero-name" aria-label={name}>
                {name.split("").map((ch, i) => (
                  <span key={i} className="char" style={{ "--i": i, "--p": `${(i / (name.length - 1)) * 100}%`, "--n": name.length }} aria-hidden="true">{ch === " " ? " " : ch}</span>
                ))}
              </h1>

              <div className="hero-role hero-in" style={{ "--d": "650ms" }}>
                <span className="role-prompt">&gt;</span>
                <span>{role}</span>
                <span className="caret" />
              </div>

              <p className="hero-sub hero-in" style={{ "--d": "800ms" }}>
                Ingénieur logiciel full stack chez <strong>Schlumberger (SLB)</strong> et en Mastère Spécialisé{" "}
                <strong>Architecte des Systèmes d'Information</strong> à Télécom Paris. Je conçois des{" "}
                <strong>systèmes distribués et événementiels</strong> pour l'industrie temps réel.
              </p>

              <div className="hero-ctas hero-in" style={{ "--d": "950ms" }}>
                <button className="btn btn-primary" onClick={() => goto("projects")} onMouseMove={magnet} onMouseLeave={unmagnet}>
                  Voir mes projets <Icon name="arrow" size={17} />
                </button>
                <a className="btn btn-ghost" href={CV_URL} download={CV_NAME} onMouseMove={magnet} onMouseLeave={unmagnet}>
                  <Icon name="download" size={17} /> Télécharger le CV
                </a>
                <button className="btn btn-link" onClick={() => goto("contact")}>Me contacter</button>
              </div>

              <div className="hero-stack hero-in" style={{ "--d": "1100ms" }}>
                {["C#", "Python", "Java", "RabbitMQ", "gRPC", "Docker", "Kubernetes", "React"].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>

            <div className="hero-photo hero-in" style={{ "--d": "400ms" }}>
              <div className="photo-ring" />
              <div className="photo-frame">
                <img src="/avatar.jpeg" alt="Portrait de Mor Talla" />
              </div>
              <div className="orbit-badge ob-1"><span className="pulse-dot" /> SLB · Paris</div>
              <div className="orbit-badge ob-2">Télécom Paris · MS</div>
              <div className="orbit-badge ob-3">{"{ event-driven }"}</div>
            </div>
          </div>

          <button className="scroll-hint" onClick={() => goto("about")} aria-label="Défiler vers le profil">
            <span className="mouse"><span /></span>
          </button>
        </section>

        {/* ── STATS ── */}
        <div className="stats-band" data-reveal>
          <div className="stats-inner">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-val"><CountUp value={s.value} suffix={s.suffix} /></div>
                <div className="stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PROFIL ── */}
        <section id="about" className="wrap">
          <SectionHead n="01" label="Profil" title="Du code aux architectures qui le portent." />
          <div className="about-grid">
            <div className="about-text" data-reveal>
              <p>
                Ingénieur diplômé de l'<strong>ESIGELEC</strong>, je travaille chez <strong>SLB</strong> sur la
                supervision temps réel d'outils industriels : pipelines d'alarmes en C# et Python, microservices
                qui communiquent via <strong>RabbitMQ</strong> et <strong>gRPC</strong>, services conteneurisés et testés.
              </p>
              <p>
                En parallèle, mon Mastère Spécialisé à <strong>Télécom Paris</strong> me donne la vue d'ensemble :
                urbanisation SI, TOGAF, ArchiMate, gouvernance et cloud. Je fais le lien entre le terrain technique et les
                décisions d'architecture, et je documente ces décisions en <strong>ADR</strong>.
              </p>
              <p>
                Je recherche un <strong>CDI</strong> d'<strong>ingénieur logiciel</strong> ou d'<strong>architecte solution junior</strong>,
                idéalement sur des systèmes distribués, industriels ou IoT.
              </p>
              <div className="chips">
                <span className="chip"><Icon name="pin" size={15} /> Paris, France</span>
                {ASSETS.map((a) => (
                  <span className="chip" key={a.label}><b>{a.label}</b>{a.value}</span>
                ))}
              </div>
            </div>

            <div className="terminal" data-reveal style={{ "--d": "120ms" }} onMouseMove={spotlight}>
              <div className="term-bar">
                <span className="tb-dot r" /><span className="tb-dot y" /><span className="tb-dot g" />
                <span className="term-title">~/mor-talla — profile.yaml</span>
              </div>
              <pre className="term-body">
<span className="c-mute"># profile.yaml</span>{"\n"}
<span className="c-key">name</span>: <span className="c-str">Mor Talla</span>{"\n"}
<span className="c-key">role</span>: <span className="c-str">Ingénieur Logiciel Full Stack</span>{"\n"}
<span className="c-key">company</span>: <span className="c-str">Schlumberger (SLB)</span>{"\n"}
<span className="c-key">education</span>:{"\n"}
{"  "}- <span className="c-str">MS Architecte SI · Télécom Paris</span>{"\n"}
{"  "}- <span className="c-str">Ingénieur · ESIGELEC</span>{"\n"}
<span className="c-key">focus</span>: [<span className="c-str">backend</span>, <span className="c-str">event-driven</span>, <span className="c-str">iot</span>, <span className="c-str">archi</span>]{"\n"}
<span className="c-key">messaging</span>: <span className="c-str">RabbitMQ · gRPC · REST</span>{"\n"}
<span className="c-key">deploy</span>: <span className="c-str">Docker · Kubernetes</span>{"\n"}
<span className="c-key">looking_for</span>: <span className="c-ok">CDI</span>{"\n"}
<span className="c-key">status</span>: <span className="c-ok">available</span> <span className="term-caret" />
              </pre>
            </div>
          </div>
        </section>

        {/* ── EXPERTISE ── */}
        <section id="expertise" className="wrap">
          <SectionHead n="02" label="Expertise" title="Trois terrains où j'apporte de la valeur." />
          <div className="pillars">
            {PILLARS.map((p, i) => (
              <article className="pillar spot" key={p.id} data-reveal style={{ "--d": `${i * 110}ms`, "--a": p.accent }}
                onMouseMove={spotlight}>
                <div className="pillar-icon"><Icon name={p.icon} size={24} /></div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        {/* ── EXPÉRIENCES ── */}
        <section id="experience" className="wrap">
          <SectionHead n="03" label="Expériences" title="Parcours professionnel." />
          <div className="tl" ref={tlRef}>
            <div className="tl-line" aria-hidden="true"><div className="tl-line-fill" /></div>
            {EXPERIENCES.map((exp, i) => (
              <article className="tl-row" key={i} data-reveal style={{ "--d": "0ms" }}>
                <div className={`tl-dot${exp.current ? " now" : ""}`} aria-hidden="true" />
                <div className="tl-meta">
                  <span className="tl-period">{exp.period}</span>
                  <span className="tl-loc"><Icon name="pin" size={13} /> {exp.location}</span>
                  {exp.current && <span className="tl-now"><span className="pulse-dot" /> Poste actuel</span>}
                </div>
                <div className="tl-card spot" onMouseMove={spotlight}>
                  <div className="tl-company">{exp.company}</div>
                  <h3 className="tl-role">{exp.role}</h3>
                  <p className="tl-summary">{exp.summary}</p>
                  <ul className="bullets">
                    {exp.tasks.map((t, j) => <li key={j}><Rich text={t} /></li>)}
                  </ul>
                  <div className="tags">{exp.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── PROJETS ── */}
        <section id="projects" className="wrap">
          <SectionHead n="04" label="Projets" title="Réalisations sélectionnées." />
          <div className="featured">
            {FEATURED_PROJECTS.map((p, i) => (
              <article className={`feat${i % 2 ? " rev" : ""}`} key={p.title} data-reveal style={{ "--a": p.accent }}>
                <div className="feat-media" onMouseMove={tilt} onMouseLeave={untilt}>
                  <img src={p.image} alt="" loading="lazy" />
                  <div className="feat-media-shade" />
                  <span className="feat-index">0{i + 1}</span>
                </div>
                <div className="feat-body">
                  <div className="feat-type">{p.type} <span>·</span> {p.role}</div>
                  <h3 className="feat-title">{p.title}</h3>
                  <ul className="bullets">
                    {p.tasks.map((t, j) => <li key={j}><Rich text={t} /></li>)}
                  </ul>
                  <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                  {p.link && (
                    <a className="feat-link" href={p.link} target="_blank" rel="noreferrer">
                      Voir le prototype <Icon name="external" size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <h3 className="sub-head" data-reveal>Autres projets</h3>
          <div className="mini-grid">
            {OTHER_PROJECTS.map((p, i) => (
              <article className="mini spot" key={p.title} data-reveal style={{ "--d": `${i * 90}ms`, "--a": p.accent }}
                onMouseMove={spotlight}>
                <div className="mini-top">
                  <span className="mini-type">{p.type}</span>
                  {p.inProgress && <span className="wip">En cours</span>}
                </div>
                <h4>{p.title}</h4>
                <p>{p.text}</p>
                <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        {/* ── STACK ── */}
        <section id="skills" className="wrap">
          <SectionHead n="05" label="Stack" title="Les outils de mon quotidien." />
          <div className="marquees" data-reveal aria-hidden="true">
            {[0, 1].map((row) => {
              const items = SKILL_GROUPS.flatMap((g) => g.items).filter((_, i) => i % 2 === row);
              return (
                <div className={`marquee${row ? " rev" : ""}`} key={row}>
                  <div className="marquee-track">
                    {[...items, ...items].map((s, i) => <span key={i}>{s}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="skill-grid">
            {SKILL_GROUPS.map((g, i) => (
              <div className="skill-card spot" key={g.name} data-reveal style={{ "--d": `${i * 80}ms`, "--a": g.color }}
                onMouseMove={spotlight}>
                <div className="skill-head"><span className="skill-dot" />{g.name}<span className="skill-count">{g.items.length}</span></div>
                <div className="tags">{g.items.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── FORMATION ── */}
        <section id="education" className="wrap">
          <SectionHead n="06" label="Formation" title="Double culture : ingénierie et architecture SI." />
          <div className="edu-grid">
            {EDUCATION.map((e, i) => (
              <article className="edu spot" key={e.school} data-reveal style={{ "--d": `${i * 120}ms`, "--a": e.accent }}
                onMouseMove={spotlight}>
                <div className="edu-top">
                  <div className="edu-logo">{e.logo}</div>
                  <span className="edu-period">{e.period}</span>
                </div>
                <div className="edu-school">{e.school}</div>
                <div className="edu-degree">{e.degree}</div>
                <div className="edu-spec">{e.specialty}</div>
                <ul className="bullets">
                  {e.items.map((t, j) => <li key={j}><Rich text={t} /></li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="wrap">
          <div className="contact" data-reveal onMouseMove={spotlight}>
            <span className="sec-label">07 · Contact</span>
            <h2 className="contact-title">
              Construisons des systèmes <span className="grad">qui tiennent la charge.</span>
            </h2>
            <p className="contact-sub">
              Disponible pour un CDI d'ingénieur logiciel ou d'architecte solution junior.
              Je réponds rapidement.
            </p>
            <div className="contact-mail">
              <a href={`mailto:${CONTACT.email}`} className="mail-big">{CONTACT.email}</a>
              <button className="copy-btn" onClick={copyEmail} aria-label="Copier l'adresse e-mail">
                <Icon name={copied ? "check" : "copy"} size={16} /> {copied ? "Copié" : "Copier"}
              </button>
            </div>
            <div className="contact-links">
              <a className="c-link" href={CONTACT.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={18} /> LinkedIn</a>
              <a className="c-link" href={CONTACT.github} target="_blank" rel="noreferrer"><Icon name="github" size={18} /> GitHub</a>
              <a className="c-link" href={`tel:${CONTACT.phone}`}><Icon name="phone" size={18} /> {CONTACT.phoneLabel}</a>
              <a className="c-link strong" href={CV_URL} download={CV_NAME}><Icon name="download" size={18} /> CV (PDF)</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} <b>Mor Talla</b></span>
        <span className="footer-mid">Ingénieur Logiciel Full Stack · Paris</span>
        <button className="footer-top" onClick={() => goto("hero")}>Retour en haut ↑</button>
      </footer>
    </>
  );
}

function SectionHead({ n, label, title }) {
  return (
    <div className="sec-head" data-reveal>
      <span className="sec-label">{n} · {label}</span>
      <h2 className="sec-title">{title}</h2>
    </div>
  );
}
