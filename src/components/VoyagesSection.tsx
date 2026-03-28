import { useState, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Heart, X, ChevronRight, Users } from "lucide-react";
import voyageMars from "@/assets/voyage-mars.jpg";
import voyageEuropa from "@/assets/voyage-europa.jpg";
import voyageLunar from "@/assets/voyage-lunar.jpg";
import voyageDeep from "@/assets/voyage-deep.jpg";
import BookingWizard from "@/components/BookingWizard";

const missions = [
  {
    id: "SV-01", destination: "Mars", title: "Red Frontier",
    description: "Touch down on Martian soil and witness twin sunsets paint the rust-red canyons. A 9-month crewed transit aboard our Aeon-class vessel with full gravity ring.",
    fullDesc: "The maiden crewed voyage to Mars is a once-in-a-lifetime milestone. You'll launch from our orbital gateway aboard the Aeon-class Vessel — featuring a full centrifuge gravity ring, private cabins, medical bay, and panoramic observation deck. The 9-month transit includes EVA suit training, daily mission briefings, and an exclusive surface excursion to Olympus Mons base camp.",
    duration: "9 months", departure: "2026 Q2", seats: 12, seatsFilled: 11,
    image: voyageMars, tag: "Maiden Voyage", price: "$4.2M",
    facts: ["Surface temp: −63°C avg", "Gravity: 3.7 m/s²", "Distance: 225M km"],
    category: "planet",
  },
  {
    id: "SV-02", destination: "Europa", title: "Icy Deep",
    description: "Orbit Jupiter's ocean moon and descend via sub-ice probe. The first civilian mission to probe beneath Europa's crust in search of hydrothermal vents.",
    fullDesc: "Embark on humanity's most ambitious exploration mission. Orbit Europa aboard our Vela-class research vessel, then deploy our pressurized sub-ice micro-probe — transmitting live video from beneath a 10km ice shell. Scientists believe hydrothermal vents may support microbial life. You may be present when we find it.",
    duration: "18 months", departure: "2027 Q1", seats: 6, seatsFilled: 3,
    image: voyageEuropa, tag: "Pioneering", price: "$12M",
    facts: ["Surface temp: −160°C", "Gravity: 1.3 m/s²", "Ocean depth: ~100km"],
    category: "moon",
  },
  {
    id: "SV-03", destination: "Lunar Orbit", title: "Selene Station",
    description: "Seven days aboard our permanent lunar orbital habitat. Experience 14 Earth-rises, micro-gravity research, and an exclusive moonwalk via pressurized lander.",
    fullDesc: "Our most accessible mission — 7 days aboard Selene Station in stable lunar orbit. Witness 14 Earth-rises, participate in micro-gravity research, enjoy the finest zero-G dining, and descend to the lunar surface via our pressurized lander for a 2-hour moonwalk. Open to all fitness levels.",
    duration: "7 days", departure: "2025 Q4", seats: 20, seatsFilled: 14,
    image: voyageLunar, tag: "Open Now", price: "$850K",
    facts: ["Surface temp: −173°C to 127°C", "Gravity: 1.6 m/s²", "Distance: 384K km"],
    category: "moon",
  },
  {
    id: "SV-04", destination: "Deep Space", title: "Void Charter",
    description: "Venture beyond the asteroid belt aboard our autonomous deep-space cruiser. No destination — only the infinite canvas of the cosmos as your guide.",
    fullDesc: "The Void Charter is unlike any other voyage. There is no fixed destination — only direction. Our autonomous Flux-class cruiser carries 4 passengers and a crew of 6 beyond the asteroid belt, into the vast dark between worlds. Featuring a full observatory dome, AI co-pilot, and gourmet kitchen. The ultimate frontier experience.",
    duration: "36 months", departure: "2028 Q3", seats: 4, seatsFilled: 4,
    image: voyageDeep, tag: "Exclusive", price: "$28M",
    facts: ["Beyond asteroid belt", "Gravity: 0 m/s²", "Distance: 500M+ km"],
    category: "deep",
  },
];

type FilterType = "all" | "planet" | "moon" | "deep";

// 3D Tilt Card
const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-80, 80], [8, -8]);
  const rotateY = useTransform(x, [-80, 80], [-8, 8]);

  const handleMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, perspective: 1000, transformStyle: "preserve-3d" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const MissionCard = ({
  mission, index, isFav, onFav, onOpen, onBook,
}: {
  mission: typeof missions[0];
  index: number;
  isFav: boolean;
  onFav: () => void;
  onOpen: () => void;
  onBook: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const seatPct = (mission.seatsFilled / mission.seats) * 100;
  const soldOut = mission.seatsFilled >= mission.seats;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: "easeOut" }}
    >
      <TiltCard className="h-full">
        <div className=" rounded-3xl overflow-hidden flex flex-col h-full group cursor-pointer">
          {/* Image */}
          <div className="relative h-52 overflow-hidden flex-shrink-0" onClick={onOpen}>
            <img src={mission.image} alt={mission.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute top-3 left-3">
              <span className={` rounded-full px-3 py-1 text-xs font-semibold font-body ${soldOut ? "bg-red-500/30 text-red-200" : "text-white"}`}>
                {soldOut ? "Sold Out" : mission.tag}
              </span>
            </div>
            <span className="absolute top-3 right-3 text-white/40 text-xs font-body">{mission.id}</span>
            <button
              onClick={(e) => { e.stopPropagation(); onFav(); }}
              className="absolute bottom-3 right-3  rounded-full p-1.5 hover:scale-110 transition-transform"
            >
              <Heart className={`h-3.5 w-3.5 ${isFav ? "fill-red-400 text-red-400" : "text-white/60"}`} />
            </button>
            <p className="absolute bottom-3 left-4 text-white/60 text-[10px] font-body uppercase tracking-widest">{mission.destination}</p>
          </div>

          {/* Content */}
          <div className="p-5 flex flex-col flex-1 gap-3" onClick={onOpen}>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-heading italic text-white text-2xl leading-tight">{mission.title}</h3>
              <span className="text-white/50 text-sm font-body font-light whitespace-nowrap">{mission.price}</span>
            </div>

            <p className="text-white/60 text-sm font-body font-light leading-relaxed flex-1 line-clamp-3">{mission.description}</p>

            {/* Seat progress */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1 text-white/40 text-[10px] font-body uppercase tracking-wider">
                  <Users className="h-3 w-3" />
                  Seats
                </div>
                <span className="text-white/60 text-[10px] font-body">{mission.seatsFilled}/{mission.seats}</span>
              </div>
              <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${soldOut ? "bg-red-400/70" : "bg-white/50"}`}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${seatPct}%` } : {}}
                  transition={{ duration: 1, delay: index * 0.12 + 0.4 }}
                />
              </div>
            </div>

            {/* Stats + CTA */}
            <div className="flex items-center gap-3 pt-1 border-t border-white/10">
              <div className="flex flex-col gap-0.5">
                <span className="text-white/35 text-[10px] font-body uppercase tracking-wider">Duration</span>
                <span className="text-white/80 text-xs font-body font-medium">{mission.duration}</span>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-white/35 text-[10px] font-body uppercase tracking-wider">Departs</span>
                <span className="text-white/80 text-xs font-body font-medium">{mission.departure}</span>
              </div>
              <div className="ml-auto flex gap-2">
                {soldOut ? (
                  <button onClick={(e) => { e.stopPropagation(); onBook(); }} className=" rounded-full px-3 py-1.5 text-[11px] font-body text-white/70 hover:text-white transition-colors">
                    Waitlist
                  </button>
                ) : (
                  <button onClick={(e) => { e.stopPropagation(); onBook(); }} className=" rounded-full p-2 hover:scale-110 transition-transform">
                    <ArrowUpRight className="h-4 w-4 text-white" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

// Mission Detail Modal
const MissionModal = ({ mission, onClose, onBook }: { mission: typeof missions[0]; onClose: () => void; onBook: () => void }) => (
  <motion.div
    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
  >
    <motion.div className="absolute inset-0 bg-black/60" onClick={onClose} />
    <motion.div
      className="relative  rounded-3xl overflow-hidden max-w-lg w-full max-h-[90vh] overflow-y-auto z-10"
      initial={{ scale: 0.9, y: 40, filter: "blur(10px)" }}
      animate={{ scale: 1, y: 0, filter: "blur(0px)" }}
      exit={{ scale: 0.9, y: 20, filter: "blur(8px)" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative h-64">
        <img src={mission.image} alt={mission.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <button onClick={onClose} className="absolute top-4 right-4  rounded-full p-2">
          <X className="h-4 w-4 text-white" />
        </button>
        <div className="absolute bottom-4 left-5">
          <p className="text-white/50 text-xs font-body uppercase tracking-widest mb-1">{mission.destination} · {mission.id}</p>
          <h2 className="font-heading italic text-white text-4xl">{mission.title}</h2>
        </div>
      </div>
      <div className="p-6 space-y-5">
        <p className="text-white/70 font-body font-light text-sm leading-relaxed">{mission.fullDesc}</p>
        <div className="grid grid-cols-3 gap-3">
          {mission.facts.map((f) => (
            <div key={f} className=" rounded-2xl p-3 text-center">
              <p className="text-white/80 text-xs font-body">{f}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[["Duration", mission.duration], ["Departs", mission.departure], ["Price", mission.price]].map(([k, v]) => (
            <div key={k} className="space-y-1">
              <p className="text-white/35 text-[10px] font-body uppercase tracking-wider">{k}</p>
              <p className="text-white font-body font-medium text-sm">{v}</p>
            </div>
          ))}
        </div>
        <button
          onClick={onBook}
          className="w-full  rounded-full py-3 text-sm font-semibold font-body text-white flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
        >
          {mission.seatsFilled >= mission.seats ? "Join Waitlist" : "Reserve Your Seat"}
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  </motion.div>
);

const VoyagesSection = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const [filter, setFilter] = useState<FilterType>("all");
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [selectedMission, setSelectedMission] = useState<typeof missions[0] | null>(null);
  const [bookingMission, setBookingMission] = useState<typeof missions[0] | null>(null);

  const toggleFav = (id: string) =>
    setFavorites((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const filtered = filter === "all" ? missions : missions.filter((m) => m.category === filter);

  const filters: { key: FilterType; label: string }[] = [
    { key: "all", label: "All Missions" },
    { key: "planet", label: "Planets" },
    { key: "moon", label: "Moons" },
    { key: "deep", label: "Deep Space" },
  ];

  return (
    <>
      <section id="voyages" className="relative z-10 px-8 lg:px-16 py-14">
        {/* Header */}
        <div ref={headerRef} className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-white/40 text-xs font-body uppercase tracking-[0.2em] mb-2"
            >
              Scheduled Missions
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={headerInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="font-heading italic text-foreground text-5xl md:text-7xl leading-none tracking-[-3px]"
            >
              Our Voyages
            </motion.h2>
          </div>
        </div>

        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex items-center gap-2 mb-8  rounded-full p-1.5 w-fit"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`rounded-full px-4 py-1.5 text-xs font-body font-medium transition-all ${
                filter === f.key
                  ? "bg-white text-black"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((mission, i) => (
              <MissionCard
                key={mission.id}
                mission={mission}
                index={i}
                isFav={favorites.has(mission.id)}
                onFav={() => toggleFav(mission.id)}
                onOpen={() => setSelectedMission(mission)}
                onBook={() => setBookingMission(mission)}
              />
            ))}
          </AnimatePresence>
        </div>

      </section>

      {/* Mission Detail Modal */}
      <AnimatePresence>
        {selectedMission && (
          <MissionModal
            mission={selectedMission}
            onClose={() => setSelectedMission(null)}
            onBook={() => { setBookingMission(selectedMission); setSelectedMission(null); }}
          />
        )}
      </AnimatePresence>

      {/* Booking Wizard */}
      <AnimatePresence>
        {bookingMission && (
          <BookingWizard
            mission={bookingMission}
            onClose={() => setBookingMission(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default VoyagesSection;

