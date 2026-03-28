import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Particle for logo assembly
interface Particle {
  x: number; y: number;
  tx: number; ty: number; // target
  vx: number; vy: number;
  r: number; o: number;
  assembled: boolean;
}

const LOGO_PATHS = [
  // Outer ring (ellipse approximation via points)
  ...Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    return { x: Math.cos(a) * 60 + 80, y: Math.sin(a) * 24 + 80 };
  }),
  // Inner circle
  ...Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    return { x: Math.cos(a) * 26 + 80, y: Math.sin(a) * 26 + 80 };
  }),
  // Center dot
  ...Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return { x: Math.cos(a) * 4 + 80, y: Math.sin(a) * 4 + 80 };
  }),
];

const IntroScreen = ({ onDone }: { onDone: () => void }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const phaseRef = useRef<"scatter" | "assemble" | "hold" | "explode" | "done">("scatter");
  const frameRef = useRef(0);
  const [showText, setShowText] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width = window.innerWidth;
    const H = canvas.height = window.innerHeight;
    const cx = W / 2 - 80;
    const cy = H / 2 - 80;

    // Init particles from random positions
    particlesRef.current = LOGO_PATHS.map((pt) => ({
      x: Math.random() * W,
      y: Math.random() * H,
      tx: pt.x + cx,
      ty: pt.y + cy,
      vx: (Math.random() - 0.5) * 3,
      vy: (Math.random() - 0.5) * 3,
      r: Math.random() * 1.5 + 0.8,
      o: Math.random() * 0.6 + 0.4,
      assembled: false,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const frame = frameRef.current;

      const particles = particlesRef.current;

      if (phaseRef.current === "scatter") {
        // Phase 1 (0-40): particles drift randomly
        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(180,210,255,${p.o * 0.5})`;
          ctx.fill();
        });
        if (frame > 40) phaseRef.current = "assemble";
      } else if (phaseRef.current === "assemble") {
        // Phase 2: particles fly to logo positions
        let allAssembled = true;
        particles.forEach((p) => {
          const dx = p.tx - p.x;
          const dy = p.ty - p.y;
          p.x += dx * 0.06;
          p.y += dy * 0.06;
          if (Math.abs(dx) > 1 || Math.abs(dy) > 1) allAssembled = false;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,225,255,${p.o})`;
          ctx.fill();
        });
        if (allAssembled || frame > 160) {
          phaseRef.current = "hold";
          setShowText(true);
        }
      } else if (phaseRef.current === "hold") {
        // Phase 3: hold assembled + show text
        particles.forEach((p) => {
          const pulse = 0.8 + 0.2 * Math.sin(frame * 0.06 + p.tx);
          ctx.beginPath();
          ctx.arc(p.tx, p.ty, p.r * pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220,240,255,${p.o * pulse})`;
          ctx.fill();
        });
        if (frame > 260) phaseRef.current = "explode";
      } else if (phaseRef.current === "explode") {
        // Phase 4: particles scatter outward + fade
        particles.forEach((p) => {
          const dx = p.tx - W / 2;
          const dy = p.ty - H / 2;
          p.tx += dx * 0.08;
          p.ty += dy * 0.08;
          p.o *= 0.93;
          ctx.beginPath();
          ctx.arc(p.tx, p.ty, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220,240,255,${p.o})`;
          ctx.fill();
        });
        if (frame > 310) {
          phaseRef.current = "done";
          setVisible(false);
          setTimeout(onDone, 600);
        }
      }

      frameRef.current++;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animRef.current);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] bg-black flex items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

          <AnimatePresence>
            {showText && (
              <motion.div
                className="relative z-10 flex flex-col items-center gap-3 pointer-events-none"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <motion.p
                  className="font-heading italic text-white/90 text-3xl tracking-widest"
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ marginTop: "180px" }}
                >
                  Space Voyages
                </motion.p>
                <motion.p
                  className="text-white/40 text-xs font-body tracking-[0.3em] uppercase"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Pioneering civilian deep-space travel
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom loading line */}
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 h-px bg-white/20 overflow-hidden"
            style={{ width: "200px" }}
          >
            <motion.div
              className="h-full bg-white/60"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3.5, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroScreen;
