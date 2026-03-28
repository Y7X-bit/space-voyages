import { useEffect, useRef } from "react";
import { useScroll, useSpring, useTransform, motion } from "framer-motion";

interface Star {
  x: number; y: number; r: number; o: number;
  twinkleSpeed: number; twinkleOffset: number;
  layer: number; // 0=far,1=mid,2=near
}

const LAYERS = [
  { count: 250, minR: 0.15, maxR: 0.55, opacity: 0.45, parallax: 0.08 },
  { count: 120, minR: 0.5,  maxR: 1.0,  opacity: 0.70, parallax: 0.22 },
  { count:  50, minR: 1.0,  maxR: 2.0,  opacity: 0.95, parallax: 0.45 },
];

const ParallaxStarField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef  = useRef<Star[]>([]);
  const animRef   = useRef<number>(0);
  const scrollYRef = useRef(0);

  const { scrollY } = useScroll();
  const smoothScroll = useSpring(scrollY, { stiffness: 40, damping: 30, restDelta: 0.5 });

  // Write scroll value into a ref — no React re-renders
  useEffect(() => {
    return smoothScroll.on("change", (v) => { scrollYRef.current = v; });
  }, [smoothScroll]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // willReadFrequently=false since we never read pixels
    const ctx = canvas.getContext("2d", { willReadFrequently: false, alpha: true });
    if (!ctx) return;

    let W = 0, H = 0;
    let frame = 0;

    const resize = () => {
      W = canvas.width  = window.innerWidth;
      H = canvas.height = window.innerHeight * 3;

      starsRef.current = LAYERS.flatMap((l, li) =>
        Array.from({ length: l.count }, () => ({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * (l.maxR - l.minR) + l.minR,
          o: Math.random() * 0.5 + 0.3,
          twinkleSpeed: Math.random() * 0.015 + 0.004,
          twinkleOffset: Math.random() * Math.PI * 2,
          layer: li,
        }))
      );
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      const stars = starsRef.current;
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const layer = LAYERS[s.layer];
        const twinkle = 0.65 + 0.35 * Math.sin(frame * s.twinkleSpeed + s.twinkleOffset);
        const alpha = s.o * twinkle * layer.opacity;

        // Offset star Y by parallax — each layer moves at different speed
        const offsetY = scrollYRef.current * layer.parallax;
        const drawY = ((s.y - offsetY) % H + H) % H;

        ctx.beginPath();
        ctx.arc(s.x, drawY, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
        ctx.fill();
      }

      frame++;
      animRef.current = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full pointer-events-none"
      style={{
        zIndex: 1,
        mixBlendMode: "screen",
        height: "300vh",
        top: 0,
        willChange: "transform",
      }}
    />
  );
};

export default ParallaxStarField;
