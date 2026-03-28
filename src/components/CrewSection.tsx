import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Clock, Dumbbell, Brain, Rocket } from "lucide-react";

const crew = [
  { initials: "Cdr.", name: "Commander Elena Vasquez", role: "Mission Commander", missions: 3, hours: "4,200", specialty: "Deep-space navigation & extra-vehicular operations", badge: "Mars Veteran" },
  { initials: "Dr.", name: "Dr. Marcus Reinhardt", role: "Chief Medical Officer", missions: 2, hours: "2,800", specialty: "Microgravity medicine & crew performance", badge: "Europa Mission" },
  { initials: "Lt.", name: "Lieutenant Sarah Mwangi", role: "Flight Systems Engineer", missions: 4, hours: "6,100", specialty: "Propulsion systems & emergency protocols", badge: "Senior Pilot" },
  { initials: "Dr.", name: "Dr. Yuki Nakashima", role: "Planetary Scientist", missions: 1, hours: "1,600", specialty: "Astrogeology & surface operations", badge: "Selene Resident" },
];

const steps = [
  { icon: Brain, label: "Cognitive & Medical Screening", duration: "2 weeks" },
  { icon: Dumbbell, label: "Physical Conditioning & G-force", duration: "8 weeks" },
  { icon: Clock, label: "Zero-G Habituation in LEO", duration: "12 weeks" },
  { icon: Rocket, label: "Mission Simulation & Sign-off", duration: "4 weeks" },
];

const CrewCard = ({ c, i, inView }: { c: typeof crew[0]; i: number; inView: boolean }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.65, delay: i * 0.1 + 0.2, ease: [0.22, 1, 0.36, 1] }}
      className=" rounded-3xl p-6 flex flex-col gap-4 cursor-pointer relative overflow-hidden"
    >
      {/* Hover glow sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-3xl"
        animate={hovered
          ? { background: "radial-gradient(ellipse at 50% 0%, rgba(180,210,255,0.08) 0%, transparent 70%)" }
          : { background: "radial-gradient(ellipse at 50% 0%, rgba(180,210,255,0.0) 0%, transparent 70%)" }
        }
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="w-14 h-14  rounded-2xl flex items-center justify-center"
        whileHover={{ rotate: [0, -5, 5, 0] }}
        transition={{ duration: 0.4 }}
      >
        <span className="font-heading italic text-white text-lg">{c.initials}</span>
      </motion.div>

      <motion.span
        className="text-[10px] font-body uppercase tracking-widest  rounded-full px-3 py-1 text-white/60 w-fit"
        whileHover={{ scale: 1.05 }}
      >
        {c.badge}
      </motion.span>

      <div>
        <p className="font-body font-semibold text-white text-sm">{c.name}</p>
        <p className="text-white/40 font-body text-xs mt-0.5">{c.role}</p>
      </div>

      <p className="text-white/50 font-body font-light text-xs leading-relaxed">{c.specialty}</p>

      <div className="grid grid-cols-2 gap-2 mt-auto">
        {[["Missions", c.missions], ["Hours", c.hours]].map(([label, val]) => (
          <motion.div
            key={String(label)}
            className=" rounded-xl p-2.5 text-center"
            whileHover={{ scale: 1.05, y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <p className="font-heading italic text-white text-xl">{val}</p>
            <p className="text-white/35 font-body text-[10px] uppercase tracking-wide">{label}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const CrewSection = () => {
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
          Flight Crew
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-heading italic text-foreground text-5xl md:text-7xl leading-none tracking-[-3px]"
        >
          The Command<br />Crew
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
        {crew.map((c, i) => (
          <CrewCard key={c.name} c={c} i={i} inView={inView} />
        ))}
      </div>

      {/* Training programme */}
      <motion.div
        initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
        animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
        transition={{ duration: 0.7, delay: 0.6 }}
        className=" rounded-3xl p-8 md:p-10"
      >
        <p className="text-white/40 text-xs font-body uppercase tracking-[0.2em] mb-2">Passenger Programme</p>
        <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-tight mb-8">
          Your 26-Week Mission Prep
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
              className="flex flex-col gap-3 group"
              whileHover={{ x: 4 }}
            >
              <div className="flex items-center gap-3">
                <motion.div
                  className="w-8 h-8  rounded-xl flex items-center justify-center shrink-0"
                  whileHover={{ rotate: 15, scale: 1.15 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <s.icon className="h-4 w-4 text-white/70" />
                </motion.div>
                <span className="font-heading italic text-white/30 text-3xl">0{i + 1}</span>
              </div>
              <p className="font-body font-medium text-white text-sm leading-snug">{s.label}</p>
              <p className="text-white/40 font-body text-xs">{s.duration}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CrewSection;

