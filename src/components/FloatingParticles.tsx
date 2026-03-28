import { useEffect, useRef } from "react";

interface Particle {
  x: number; y: number; vx: number; vy: number;
  r: number; o: number; life: number; maxLife: number;
}

const FloatingParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: false, alpha: true });
    if (!ctx) return;

    let W = 0, H = 0, animId: number;
    let particles: Particle[] = [];
    let frame = 0;

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    const spawn = () => {
      particles.push({
        x: Math.random() * W,
        y: H + 10,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(Math.random() * 0.5 + 0.15),
        r: Math.random() * 1.4 + 0.3,
        o: Math.random() * 0.4 + 0.08,
        life: 0,
        maxLife: Math.random() * 280 + 180,
      });
    };

    const draw = () => {
      animId = requestAnimationFrame(draw);

      // Skip every other frame — 30fps is plenty for ambient particles
      frame++;
      if (frame % 2 !== 0) return;

      ctx.clearRect(0, 0, W, H);

      // Spawn less aggressively — max 40 particles
      if (frame % 18 === 0 && particles.length < 40) spawn();

      const half = frame * 0.006;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (p.life >= p.maxLife || p.y < -20) {
          particles.splice(i, 1);
          continue;
        }
        const fade = p.life < 30 ? p.life / 30 : p.life > p.maxLife - 50 ? (p.maxLife - p.life) / 50 : 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(180,210,255,${(p.o * fade).toFixed(3)})`;
        ctx.fill();
        p.x += p.vx + Math.sin(half + p.x * 0.01) * 0.1;
        p.y += p.vy;
        p.life++;
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[2] pointer-events-none"
      style={{ mixBlendMode: "screen", opacity: 0.55, willChange: "transform" }}
    />
  );
};

export default FloatingParticles;
