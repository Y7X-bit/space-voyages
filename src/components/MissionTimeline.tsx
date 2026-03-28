import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const events = [
  { date: "2025 Q4", id: "SV-03", label: "Selene Station", dest: "Lunar Orbit", status: "open", seats: 6 },
  { date: "2026 Q1", id: "SV-00", label: "Orbital Shakedown", dest: "Low Earth Orbit", status: "closed", seats: 0 },
  { date: "2026 Q2", id: "SV-01", label: "Red Frontier", dest: "Mars", status: "full", seats: 0 },
  { date: "2027 Q1", id: "SV-02", label: "Icy Deep", dest: "Europa", status: "open", seats: 3 },
  { date: "2027 Q3", id: "SV-05", label: "Titan Survey", dest: "Titan", status: "announced", seats: 8 },
  { date: "2028 Q3", id: "SV-04", label: "Void Charter", dest: "Deep Space", status: "exclusive", seats: 0 },
];

const statusStyles: Record<string, string> = {
  open: "bg-green-400/20 text-green-300 border border-green-400/30",
  closed: "bg-white/10 text-white/30",
  full: "bg-red-400/20 text-red-300 border border-red-400/30",
  announced: "bg-blue-400/20 text-blue-300 border border-blue-400/30",
  exclusive: "bg-purple-400/20 text-purple-300 border border-purple-400/30",
};

const dotColors: Record<string, string> = {
  open: "bg-green-400 border-green-300 shadow-[0_0_8px_rgba(74,222,128,0.7)]",
  full: "bg-red-400 border-red-300 shadow-[0_0_8px_rgba(248,113,113,0.7)]",
  announced: "bg-blue-400 border-blue-300",
  exclusive: "bg-purple-400 border-purple-300",
  closed: "bg-white/20 border-white/30",
};

const MissionTimeline = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="relative z-10 px-8 lg:px-16 py-24">
      <div ref={ref} className="mb-14">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-white/40 text-xs font-body uppercase tracking-[0.2em] mb-2"
        >
          2025–2028
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-heading italic text-foreground text-5xl md:text-7xl leading-none tracking-[-3px]"
        >
          Mission Timeline
        </motion.h2>
      </div>

      <div className="overflow-x-auto pb-4">
        <div className="relative min-w-[700px]">
          {/* Timeline line with animated fill */}
          <div className="absolute top-8 left-0 right-0 h-px bg-white/10" />
          <motion.div
            className="absolute top-8 left-0 h-px"
            style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.5), rgba(180,210,255,0.3))" }}
            initial={{ width: "0%" }}
            animate={inView ? { width: "100%" } : {}}
            transition={{ duration: 1.5, delay: 0.4, ease: "easeInOut" }}
          />

          <div className="grid grid-cols-6 gap-4">
            {events.map((ev, i) => (
              <motion.div
                key={ev.id}
                initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
                animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                className="flex flex-col items-center gap-3"
                whileHover={{ y: -4 }}
              >
                {/* Animated dot */}
                <motion.div
                  className={`w-4 h-4 rounded-full border-2 z-10 ${dotColors[ev.status]}`}
                  initial={{ scale: 0 }}
                  animate={inView ? { scale: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 400 }}
                  whileHover={{ scale: 1.5 }}
                />

                {/* Card */}
                <motion.div
                  className=" rounded-2xl p-3 w-full text-center cursor-default"
                  whileHover={{ scale: 1.04, boxShadow: "0 8px 30px rgba(0,0,0,0.3)" }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-white/35 text-[10px] font-body tracking-wider mb-1">{ev.date}</p>
                  <p className="text-white font-body font-semibold text-xs mb-0.5">{ev.label}</p>
                  <p className="text-white/50 text-[10px] font-body mb-2">{ev.dest}</p>
                  <motion.span
                    className={`text-[10px] font-body rounded-full px-2 py-0.5 uppercase tracking-wide ${statusStyles[ev.status]}`}
                    whileHover={{ scale: 1.08 }}
                  >
                    {ev.status}
                  </motion.span>
                  {ev.seats > 0 && (
                    <motion.p
                      className="text-white/40 text-[10px] font-body mt-1"
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      {ev.seats} seats left
                    </motion.p>
                  )}
                </motion.div>

                <p className="text-white/40 text-[10px] font-body font-mono">{ev.id}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionTimeline;

