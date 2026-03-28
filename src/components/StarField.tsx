import { useEffect, useRef } from "react";

interface Star {
  x: number; y: number; r: number; o: number; speed: number;
}
interface Meteor {
  x: number; y: number; len: number; speed: number; angle: number;
  life: number; maxLife: number; active: boolean;
}

const StarField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0, H = 0;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      stars = Array.from({ length: 220 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.2,
        o: Math.random() * 0.7 + 0.3,
        speed: Math.random() * 0.3 + 0.05,
      }));
    };

    const spawnMeteor = () => {
      const angle = Math.PI / 5;
      meteors.push({
        x: Math.random() * W * 0.8,
        y: Math.random() * H * 0.4,
        len: Math.random() * 120 + 80,
        speed: Math.random() * 5 + 4,
        angle,
        life: 0,
        maxLife: Math.random() * 40 + 30,
        active: true,
      });
    };

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Stars
      stars.forEach((s) => {
        const twinkle = 0.5 + 0.5 * Math.sin(frame * s.speed + s.x);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.o * twinkle})`;
        ctx.fill();
      });

      // Meteors
      if (frame % 90 === 0 && meteors.length < 4) spawnMeteor();
      meteors = meteors.filter((m) => m.active);
      meteors.forEach((m) => {
        const progress = m.life / m.maxLife;
        const alpha = progress < 0.3 ? progress / 0.3 : 1 - (progress - 0.3) / 0.7;
        const tail = m.len * (1 - progress * 0.5);
        const grad = ctx.createLinearGradient(
          m.x, m.y,
          m.x - Math.cos(m.angle) * tail,
          m.y - Math.sin(m.angle) * tail
        );
        grad.addColorStop(0, `rgba(255,255,255,${alpha * 0.9})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - Math.cos(m.angle) * tail, m.y - Math.sin(m.angle) * tail);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        m.x += Math.cos(m.angle) * m.speed;
        m.y += Math.sin(m.angle) * m.speed;
        m.life++;
        if (m.life >= m.maxLife) m.active = false;
      });

      frame++;
      animId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{ mixBlendMode: "screen" }}
    />
  );
};

export default StarField;
