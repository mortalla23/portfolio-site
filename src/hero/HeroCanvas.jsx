import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../ui/reduced-motion";

// Fond animé du hero : un bus d'événements entre services, avec paquets qui circulent.

const HERO_NODES = [
  { id: "api",   label: "REST API",   x: 0.60, y: 0.22 },
  { id: "grpc",  label: "gRPC",       x: 0.84, y: 0.16 },
  { id: "mq",    label: "RabbitMQ",   x: 0.73, y: 0.46 },
  { id: "alarm", label: "Docker",     x: 0.93, y: 0.42 },
  { id: "iot",   label: "Spring Boot",x: 0.56, y: 0.66 },
  { id: "k8s",   label: "Kubernetes", x: 0.82, y: 0.74 },
  { id: "db",    label: "MongoDB",    x: 0.66, y: 0.90 },
  { id: "can",   label: "React",      x: 0.96, y: 0.88 },
];
const HERO_EDGES = [
  ["api", "mq"], ["grpc", "mq"], ["mq", "alarm"], ["iot", "mq"], ["mq", "k8s"],
  ["api", "grpc"], ["k8s", "db"], ["iot", "db"], ["k8s", "can"], ["alarm", "k8s"],
];
const PACKET_COLORS = ["#818cf8", "#a78bfa", "#22d3ee", "#34d399"];

export default function HeroCanvas() {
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
    const byId = Object.fromEntries(HERO_NODES.map((n) => [n.id, n]));

    const spawn = () => {
      const [a, b] = HERO_EDGES[(Math.random() * HERO_EDGES.length) | 0];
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
      for (const [a, b] of HERO_EDGES) {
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
      for (const n of HERO_NODES) {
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
