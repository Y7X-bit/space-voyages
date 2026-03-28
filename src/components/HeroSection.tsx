import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const HeroSection = () => {
  const handleBookVoyage = () => {
    const section = document.getElementById("voyages");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="flex-1 flex items-center justify-center px-6 pt-24 pb-12">
      <motion.div
        className="w-full max-w-2xl text-center animate-drift-y"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <p className="mb-3 text-xs md:text-sm font-body uppercase tracking-[0.28em] text-white/72">
          Space Voyages
        </p>
        <h1 className="text-4xl md:text-5xl font-heading italic text-white leading-tight animate-drift-x">
          Explore Beyond Earth
        </h1>

        <p className="mt-4 text-sm md:text-base text-white/70 font-body max-w-lg mx-auto leading-relaxed">
          Safer, simpler, and clearer deep-space mission booking.
        </p>

        <button
          className="mt-6 inline-flex items-center gap-2 rounded-full glass-chip shimmer-pass hover-lift animate-pulse-border text-white px-5 py-2.5 text-sm font-medium font-body transition-all hover:brightness-110"
          onClick={handleBookVoyage}
        >
          Book a Voyage
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </motion.div>
    </section>
  );
};

export default HeroSection;

