import { motion, useInView, animate } from "framer-motion";
import { useRef, useEffect } from "react";

const stats = [
  { value: 100, suffix: "%", label: "Safety Record", sub: "Zero incidents across all missions" },
  { value: 47, suffix: "+", label: "Missions Flown", sub: "Since our founding in 2019" },
  { value: 312, suffix: "", label: "Crew Members", sub: "Certified deep-space specialists" },
  { value: 99, suffix: "%", label: "Satisfaction", sub: "Across all civilian passengers" },
];

const AnimatedCounter = ({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) => {
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 2.2,
      ease: "easeOut",
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = Math.round(v) + suffix;
      },
    });
    return controls.stop;
  }, [inView, value, suffix]);

  return <span ref={countRef}>0{suffix}</span>;
};

const StatsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative z-10 px-8 lg:px-16 py-14">
      <div ref={ref} className="mb-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-white/40 text-xs font-body uppercase tracking-[0.2em] mb-2"
        >
          Why Space Voyages
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-heading italic text-foreground text-5xl md:text-7xl leading-none tracking-[-3px]"
        >
          Built for the Brave
        </motion.h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 50, scale: 0.9, filter: "blur(8px)" }}
            animate={inView ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.65, delay: i * 0.12 + 0.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, scale: 1.04 }}
            className=" rounded-3xl p-6 flex flex-col gap-2 cursor-default group relative overflow-hidden"
          >
            {/* Radial glow on hover */}
            <motion.div
              className="absolute inset-0 pointer-events-none rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(180,210,255,0.1) 0%, transparent 70%)" }}
            />

            <motion.span
              className="font-heading italic text-white text-5xl md:text-6xl leading-none tracking-tight"
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: i * 0.12 + 0.4 }}
            >
              <AnimatedCounter value={s.value} suffix={s.suffix} inView={inView} />
            </motion.span>
            <motion.span
              className="text-white/90 font-body font-semibold text-sm"
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12 + 0.5 }}
            >
              {s.label}
            </motion.span>
            <motion.span
              className="text-white/40 font-body font-light text-xs leading-snug"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: i * 0.12 + 0.65 }}
            >
              {s.sub}
            </motion.span>

            {/* Animated bottom bar */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-[2px]"
              initial={{ scaleX: 0, originX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1, delay: i * 0.12 + 0.5, ease: "easeOut" }}
              style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.4), transparent)" }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;

