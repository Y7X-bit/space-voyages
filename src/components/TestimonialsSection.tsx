import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  { name: "Dr. Amara Osei-Bonsu", role: "Astrophysicist · SV-03 Selene Orbital", quote: "Standing on the lunar surface, watching Earth suspended in the void above — there are genuinely no words sufficient for it. Space Voyages exceeded every expectation I held for what a civilian mission could be.", stars: 5, avatar: "AO" },
  { name: "Jonathan Hargreaves", role: "Venture Capital Partner · SV-01 Mars", quote: "The nine-month transit aboard the Aeon-class vessel felt purposeful every single day. When we made landfall on Mars and I heard the crunch of regolith beneath my boots, it became the most significant moment of my life.", stars: 5, avatar: "JH" },
  { name: "Isabelle Fontaine", role: "Contemporary Artist · SV-03 Selene Orbital", quote: "I completed fourteen paintings of Earthrise from the observation deck. The architecture of Selene Station — its precision, its silence — felt like inhabiting a work of art in its own right. Utterly incomparable.", stars: 5, avatar: "IF" },
  { name: "Kenji Nakashima", role: "Aerospace Engineer · SV-02 Europa", quote: "The sub-ice probe transmission arrived live into our helmets. We were present for the first footage ever captured beneath the surface of another world's ocean. The entire crew fell silent. It was a genuinely historic moment.", stars: 5, avatar: "KN" },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const prev = () => { setDirection(-1); setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length); };
  const next = () => { setDirection(1); setCurrent((c) => (c + 1) % testimonials.length); };

  return (
    <section className="relative z-10 px-8 lg:px-16 py-14">
      <div ref={ref} className="mb-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-white/40 text-xs font-body uppercase tracking-[0.2em] mb-2"
        >
          Passenger Logs
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="font-heading italic text-foreground text-5xl md:text-7xl leading-none tracking-[-3px]"
        >
          From the Void
        </motion.h2>
      </div>

      <motion.div
        className="max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            initial={{ opacity: 0, x: direction * 60, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: direction * -60, filter: "blur(6px)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className=" rounded-3xl p-8 md:p-10 relative overflow-hidden"
          >
            {/* Quote mark */}
            <motion.div
              className="absolute top-6 right-8 font-heading italic text-white/5 text-[120px] leading-none pointer-events-none select-none"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              "
            </motion.div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: testimonials[current].stars }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0, rotate: -30 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ delay: i * 0.08 + 0.15, type: "spring", stiffness: 400 }}
                >
                  <Star className="h-4 w-4 fill-white/70 text-white/70" />
                </motion.div>
              ))}
            </div>

            <motion.blockquote
              className="font-heading italic text-white text-2xl md:text-3xl leading-snug mb-8 tracking-[-1px] relative z-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              "{testimonials[current].quote}"
            </motion.blockquote>

            <div className="flex items-center gap-4">
              <motion.div
                className="w-12 h-12  rounded-full flex items-center justify-center text-white font-body font-semibold text-sm"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
                whileHover={{ scale: 1.1 }}
              >
                {testimonials[current].avatar}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
              >
                <p className="text-white font-body font-semibold text-sm">{testimonials[current].name}</p>
                <p className="text-white/40 font-body text-xs">{testimonials[current].role}</p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4 mt-6">
          <motion.button
            onClick={prev}
            className=" rounded-full p-2.5"
            whileHover={{ scale: 1.15, x: -3 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="h-4 w-4 text-white" />
          </motion.button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <motion.button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className="h-2 rounded-full transition-all"
                animate={{ width: i === current ? 24 : 8, background: i === current ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.3)" }}
                whileHover={{ scale: 1.3 }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </div>
          <motion.button
            onClick={next}
            className=" rounded-full p-2.5"
            whileHover={{ scale: 1.15, x: 3 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="h-4 w-4 text-white" />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
};

export default TestimonialsSection;

