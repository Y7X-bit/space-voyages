import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { Zap, Shield, Cpu, Wind, Orbit, Radio } from "lucide-react";

const techs = [
  { icon: Zap, title: "Ion Pulse Drive", tag: "Propulsion", desc: "Advanced xenon ion thrusters deliver a specific impulse of 12,000 Isp, reducing Earth–Mars transit to 74 days at peak operational efficiency.", stat: "74 days", statLabel: "Mars transit" },
  { icon: Shield, title: "Magnetosphere Shell", tag: "Radiation Protection", desc: "Active magnetic shielding envelops every habitation module, deflecting high-energy cosmic rays and solar particle events with no measurable performance degradation.", stat: "99.97%", statLabel: "Particle rejection" },
  { icon: Cpu, title: "Aeon-Class AI Core", tag: "Navigation", desc: "Our autonomous deep-space navigation system recalculates orbital trajectory 2,400 times per second, maintaining sub-kilometre precision at distances exceeding 400 million kilometres.", stat: "2,400×/s", statLabel: "Route recalculation" },
  { icon: Wind, title: "BioDome Life Support", tag: "Life Systems", desc: "A fully closed-loop atmospheric recycling system sustains Earth sea-level pressure and a precise 78/21 nitrogen-oxygen ratio throughout the entire voyage duration.", stat: "100%", statLabel: "Closed-loop efficiency" },
  { icon: Orbit, title: "Orbital Relay Network", tag: "Infrastructure", desc: "Six permanently crewed orbital relay stations positioned between Earth and Mars provide continuous resupply capability, emergency rendezvous, and communications amplification.", stat: "6 stations", statLabel: "En-route relay points" },
  { icon: Radio, title: "Deep-Space Laser Array", tag: "Communications", desc: "A 4 Tbps optical communications link maintains a continuous, high-bandwidth connection to Earth — with latency governed solely by the speed of light, never by infrastructure failure.", stat: "4 Tbps", statLabel: "Interplanetary link" },
];

const TechCard = ({ t, i, inView }: { t: typeof techs[0]; i: number; inView: boolean }) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rotX.set(((e.clientY - rect.top - rect.height / 2) / rect.height) * -10);
    rotY.set(((e.clientX - rect.left - rect.width / 2) / rect.width) * 10);
  };
  const handleLeave = () => { rotX.set(0); rotY.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.65, delay: i * 0.09 + 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", perspective: 800 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className=" rounded-3xl p-7 flex flex-col gap-4 group cursor-pointer relative overflow-hidden"
    >
      {/* Shimmer on hover */}
      <motion.div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.0) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.0) 100%)",
          backgroundSize: "200% 200%",
        }}
        whileHover={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 0.6 }}
      />

      <div className="flex items-start justify-between">
        <motion.div
          className=" rounded-2xl p-3"
          whileHover={{ scale: 1.15, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <t.icon className="h-5 w-5 text-white/80" />
        </motion.div>
        <span className="text-[10px] font-body uppercase tracking-widest text-white/35 mt-1">{t.tag}</span>
      </div>

      <motion.h3
        className="font-heading italic text-white text-2xl leading-tight tracking-tight"
        whileHover={{ x: 4 }}
        transition={{ duration: 0.2 }}
      >
        {t.title}
      </motion.h3>

      <p className="text-white/50 font-body font-light text-sm leading-relaxed flex-1">{t.desc}</p>

      <motion.div
        className=" rounded-2xl px-4 py-3 flex items-center justify-between mt-auto"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <motion.span
          className="font-heading italic text-white text-xl"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: i * 0.09 + 0.6 }}
        >
          {t.stat}
        </motion.span>
        <span className="text-white/40 font-body text-[10px] uppercase tracking-wider">{t.statLabel}</span>
      </motion.div>
    </motion.div>
  );
};

const TechnologySection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative z-10 px-8 lg:px-16 py-14">
      <div ref={ref} className="mb-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-white/40 text-xs font-body uppercase tracking-[0.2em] mb-2"
        >
          Engineering
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-heading italic text-foreground text-5xl md:text-7xl leading-none tracking-[-3px]"
        >
          Built at the Edge<br />of the Possible
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/50 font-body font-light text-sm md:text-base mt-4 max-w-xl leading-relaxed"
        >
          Every component engineered to one singular obsession — returning you home safely from the furthest reaches of our solar system.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {techs.map((t, i) => (
          <TechCard key={t.title} t={t} i={i} inView={inView} />
        ))}
      </div>
    </section>
  );
};

export default TechnologySection;

