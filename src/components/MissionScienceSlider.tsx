import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Slide = {
  kicker: string;
  title: string;
  body: string;
};

const slides = [
  {
    kicker: "Mission Science",
    title: "Mission Science",
    body: "Each Voyage Advances Human Knowledge.",
  },
  {
    kicker: "Research Context",
    title: "Beyond Leisure Travel",
    body: "Our missions are not leisure travel. Every passenger participates in live scientific research that cannot be replicated in any terrestrial or orbital environment.",
  },
  {
    kicker: "Microgravity Biology",
    title: "Cells, Plants, Organ-on-Chip",
    body: "Each mission carries a six-rack science suite conducting structured studies on cellular behaviour, plant development, and organ-on-chip responses under genuine deep-space conditions.",
  },
  {
    kicker: "Astrobiology Sampling",
    title: "Surface and Atmosphere Samples",
    body: "Dedicated sample return canisters collect regolith and atmospheric data on every surface mission, with materials distributed to 14 accredited partner research institutions worldwide.",
  },
  {
    kicker: "Atmospheric Observation",
    title: "Civilian Climate Dataset",
    body: "Our vessels carry multi-spectral imaging arrays that continuously map Earth's atmosphere during every transit, contributing to the largest independently gathered civilian climate dataset in existence.",
  },
] as Slide[];

const MissionScienceSlider = () => {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((current) => (current - 1 + slides.length) % slides.length);
  const next = () => setIndex((current) => (current + 1) % slides.length);

  return (
    <section className="relative z-10 px-5 lg:px-12 py-10 animate-drift-y">
      <div className="rounded-3xl p-6 md:p-8 min-h-[260px] flex flex-col justify-between hover-lift">
        <div className="text-white/45 text-xs uppercase tracking-[0.2em] font-body animate-drift-x">Mission Science</div>

        <div className="relative mt-4 min-h-[130px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${slides[index].kicker}-${slides[index].title}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full max-w-3xl text-center"
            >
              <p className="text-white/50 text-xs uppercase tracking-[0.2em] font-body mb-3">
                {slides[index].kicker}
              </p>
              <h2 className="font-heading italic text-white text-2xl md:text-4xl leading-tight">
                {slides[index].title}
              </h2>
              <p className="mt-3 text-white/75 text-sm md:text-[15px] font-body leading-relaxed max-w-2xl mx-auto">
                {slides[index].body}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((_, dotIndex) => (
              <button
                key={dotIndex}
                onClick={() => setIndex(dotIndex)}
                aria-label={`Go to slide ${dotIndex + 1}`}
                className={`h-2 rounded-full transition-all ${dotIndex === index ? "w-6 bg-white/90" : "w-2 bg-white/35"}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="rounded-full border border-white/20 p-2 text-white/80 hover:bg-white/10 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next slide"
              className="rounded-full border border-white/20 p-2 text-white/80 hover:bg-white/10 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionScienceSlider;


