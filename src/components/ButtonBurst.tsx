import { useEffect, useRef } from "react";

interface Ring {
  x: number; y: number;
  r: number; maxR: number;
  alpha: number; life: number; maxLife: number;
}

interface Dot {
  x: number; y: number;
  vx: number; vy: number;
  r: number; alpha: number;
  life: number; maxLife: number;
  hue: number;
}

/**
 * ButtonBurst — global canvas overlay that fires a space-particle
 * burst + dissolving ring at every button/a/[role=button] click.
 * pointer-events: none so it never blocks interaction.
 */
const ButtonBurst = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ringsRef  = useRef<Ring[]>([]);
  const dotsRef   = useRef<Dot[]>([]);
  const animRef   = useRef<number>(0);
  const activeRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: false });
    if (!ctx) return;

    // ── Resize ────────────────────────────────────────────────
    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // ── Spawn burst at (px, py) ──────────────────────────────
    const spawnBurst = (px: number, py: number) => {
      // 2 expanding rings
      ringsRef.current.push(
        { x: px, y: py, r: 4,  maxR: 52, alpha: 0.7, life: 0, maxLife: 28 },
        { x: px, y: py, r: 4,  maxR: 32, alpha: 0.45, life: 0, maxLife: 20 },
      );

      // 14 scattered glowing dots
      for (let i = 0; i < 14; i++) {
        const angle  = (i / 14) * Math.PI * 2 + Math.random() * 0.4;
        const speed  = Math.random() * 2.8 + 1.2;
        const hue    = Math.random() < 0.5 ? 210 : 195; // icy blue / cyan
        dotsRef.current.push({
          x: px, y: py,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6, // slight upward drift
          r: Math.random() * 2.2 + 0.8,
          alpha: Math.random() * 0.6 + 0.4,
          life: 0,
          maxLife: Math.floor(Math.random() * 22 + 18),
          hue,
        });
      }

      if (!activeRef.current) {
        activeRef.current = true;
        draw();
      }
    };

    // ── Click listener ───────────────────────────────────────
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest("button, a, [role='button'], [data-burst]") ||
        target.tagName === "BUTTON" ||
        target.tagName === "A"
      ) {
        spawnBurst(e.clientX, e.clientY);
      }
    };
    window.addEventListener("click", onClick, { passive: true });

    // ── Draw loop (runs only while particles exist) ──────────
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Rings
      const rings = ringsRef.current;
      for (let i = rings.length - 1; i >= 0; i--) {
        const ring = rings[i];
        ring.life++;
        ring.r = 4 + (ring.maxR - 4) * (ring.life / ring.maxLife);
        ring.alpha = 0.7 * (1 - ring.life / ring.maxLife);

        ctx.beginPath();
        ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(180,225,255,${ring.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (ring.life >= ring.maxLife) rings.splice(i, 1);
      }

      // Dots
      const dots = dotsRef.current;
      for (let i = dots.length - 1; i >= 0; i--) {
        const d = dots[i];
        d.life++;
        const progress = d.life / d.maxLife;
        const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

        // Gravity + damping
        d.vy += 0.06;
        d.vx *= 0.97;
        d.vy *= 0.97;
        d.x  += d.vx;
        d.y  += d.vy;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${d.hue},80%,80%,${(d.alpha * fade).toFixed(3)})`;
        ctx.fill();

        if (d.life >= d.maxLife) dots.splice(i, 1);
      }

      if (rings.length > 0 || dots.length > 0) {
        animRef.current = requestAnimationFrame(draw);
      } else {
        activeRef.current = false;
      }
    };

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9999 }}
    />
  );
};

export default ButtonBurst;
