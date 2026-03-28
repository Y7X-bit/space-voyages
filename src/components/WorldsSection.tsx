import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import planetMars from "@/assets/planet-mars.jpg";
import planetEuropa from "@/assets/planet-europa.jpg";
import planetMoon from "@/assets/planet-moon.jpg";
import planetDeep from "@/assets/planet-deep.jpg";

const worlds = [
  { name: "Mars", subtitle: "The Red Planet", image: planetMars, temp: "−63°C avg", gravity: "3.7 m/s²", distance: "225M km", atmosphere: "CO₂ 95%", day: "24h 37m", description: "Fourth planet from the Sun. Mars hosts the tallest volcano in the solar system — Olympus Mons at 22km — and ancient river valleys hinting at a watery past. Dusty, dramatic, and hauntingly beautiful.", earth: { temp: "15°C avg", gravity: "9.8 m/s²", atmosphere: "N₂ 78%", day: "24h 00m" }, color: "from-orange-900/50 to-red-900/30" },
  { name: "Europa", subtitle: "Jupiter's Ocean Moon", image: planetEuropa, temp: "−160°C", gravity: "1.3 m/s²", distance: "628M km", atmosphere: "O₂ trace", day: "3.5 days", description: "Europa harbors a vast liquid ocean beneath a 10km ice shell. Tidal heating from Jupiter keeps the interior warm. One of the most promising places to search for extraterrestrial life.", earth: { temp: "15°C avg", gravity: "9.8 m/s²", atmosphere: "N₂ 78%", day: "24h 00m" }, color: "from-blue-900/50 to-cyan-900/30" },
  { name: "Lunar", subtitle: "Earth's Moon", image: planetMoon, temp: "−173°C to 127°C", gravity: "1.6 m/s²", distance: "384K km", atmosphere: "None", day: "27.3 days", description: "Our nearest neighbor has been visited by 12 humans and now houses our Selene permanent orbital station. The lunar surface holds billions of years of solar system history in its ancient craters.", earth: { temp: "15°C avg", gravity: "9.8 m/s²", atmosphere: "N₂ 78%", day: "24h 00m" }, color: "from-gray-700/50 to-gray-900/30" },
  { name: "Deep Space", subtitle: "Beyond the Asteroid Belt", image: planetDeep, temp: "−270°C", gravity: "~0 m/s²", distance: "500M+ km", atmosphere: "Cosmic void", day: "Infinite", description: "Beyond the asteroid belt lies uncharted territory — gas giant systems, distant ice worlds, and the cometary cloud. The Void Charter takes you further than any civilian has ever traveled.", earth: { temp: "15°C avg", gravity: "9.8 m/s²", atmosphere: "N₂ 78%", day: "24h 00m" }, color: "from-purple-900/50 to-indigo-900/30" },
];

const StatRow = ({ label, earth, dest, inView, delay }: { label: string; earth: string; dest: string; inView: boolean; delay: number }) => (
  <motion.div
    className="grid grid-cols-3 items-center gap-3 py-2 border-b border-white/[0.08]"
    initial={{ opacity: 0, x: -20 }}
    animate={inView ? { opacity: 1, x: 0 } : {}}
    transition={{ duration: 0.4, delay }}
  >
    <span className="text-white/40 text-xs font-body">{earth}</span>
    <span className="text-white/25 text-[10px] font-body uppercase tracking-wider text-center">{label}</span>
    <motion.span
      className="text-white/80 text-xs font-body text-right"
      whileHover={{ scale: 1.05, color: "rgba(255,255,255,1)" }}
    >
      {dest}
    </motion.span>
  </motion.div>
);

const WorldsSection = () => {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const world = worlds[active];

  return (
    <section id="worlds" className="relative z-10 px-8 lg:px-16 py-14">
      <div ref={ref} className="mb-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-white/40 text-xs font-body uppercase tracking-[0.2em] mb-2"
        >
          Destinations
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-heading italic text-foreground text-5xl md:text-7xl leading-none tracking-[-3px]"
        >
          Worlds Await
        </motion.h2>
      </div>

      {/* Planet selector tabs */}
      <motion.div
        className="flex gap-2 mb-8 flex-wrap"
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {worlds.map((w, i) => (
          <motion.button
            key={w.name}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-body transition-all ${
              active === i ? "bg-white text-black font-medium" : " text-white/60 hover:text-white"
            }`}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.96 }}
            animate={active === i ? { scale: 1.04 } : { scale: 1 }}
          >
            {w.name}
          </motion.button>
        ))}
      </motion.div>

      {/* World detail card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={world.name}
          initial={{ opacity: 0, y: 30, filter: "blur(10px)", scale: 0.98 }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
          exit={{ opacity: 0, y: -20, filter: "blur(8px)", scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* Planet image */}
          <div
            className="rounded-3xl overflow-hidden relative h-80 lg:h-auto group"
            style={{
              boxShadow:
                "inset 0 1px 1px rgba(255,255,255,0.22), 0 16px 48px rgba(0,0,0,0.18)",
            }}
          >
            {/* Full-brightness planet image */}
            <motion.img
              src={world.image}
              alt={world.name}
              className="w-full h-full object-cover"
              style={{ opacity: 1 }}
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              whileHover={{ scale: 1.04 }}
            />

            {/*  frosted layer — light translucent, NOT dark */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(160deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 40%, transparent 70%)",
                backdropFilter: "blur(0px)",
              }}
            />

            {/* Bottom name fade — uses world tint colour instead of black */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(20,14,10,0.38) 0%, rgba(20,14,10,0.08) 35%, transparent 60%)",
              }}
            />


            <div className="absolute bottom-6 left-6">
              <motion.p
                className="text-white/50 text-xs font-body uppercase tracking-widest mb-1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                {world.subtitle}
              </motion.p>
              <motion.h3
                className="font-heading italic text-white text-5xl leading-none"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                {world.name}
              </motion.h3>
            </div>
            <motion.div
              className="absolute top-4 right-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.08 }}
            >
              <span className=" rounded-full px-3 py-1 text-xs font-body text-white">{world.distance}</span>
            </motion.div>
          </div>

          {/* Info panel */}
          <div className=" rounded-3xl p-7 flex flex-col justify-between gap-5">
            <motion.p
              className="text-white/60 text-sm font-body font-light leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {world.description}
            </motion.p>

            <div>
              <div className="grid grid-cols-3 mb-3">
                <span className="text-white/25 text-[10px] font-body uppercase tracking-wider">Earth</span>
                <div />
                <span className="text-white/50 text-[10px] font-body uppercase tracking-wider text-right">{world.name}</span>
              </div>
              {[
                { label: "Temperature", earth: world.earth.temp, dest: world.temp },
                { label: "Gravity", earth: world.earth.gravity, dest: world.gravity },
                { label: "Atmosphere", earth: world.earth.atmosphere, dest: world.atmosphere },
                { label: "Day Length", earth: world.earth.day, dest: world.day },
              ].map((r, i) => (
                <StatRow key={r.label} {...r} inView={inView} delay={0.3 + i * 0.06} />
              ))}
            </div>

            <motion.button
              className=" rounded-full px-5 py-2.5 text-sm font-body font-medium text-white flex items-center gap-2 w-fit"
              whileHover={{ scale: 1.06, x: 4 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, delay: 0.45 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Book This Voyage
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUpRight className="h-4 w-4" />
              </motion.span>
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

export default WorldsSection;

