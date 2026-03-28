import { motion } from "framer-motion";

const SafetyRecordSection = () => {
  return (
    <section className="relative z-10 px-6 lg:px-16 py-16 animate-drift-y">
      <motion.div
        className=" rounded-3xl p-8 md:p-12 text-center hover-lift shimmer-pass animate-pulse-border"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <p className="text-white/45 text-xs uppercase tracking-[0.2em] font-body mb-3">
          Safety First
        </p>
        <h2 className="font-heading italic text-white text-4xl md:text-6xl leading-tight animate-drift-x">
          An Unblemished
          <br />
          Safety Record.
        </h2>
      </motion.div>
    </section>
  );
};

export default SafetyRecordSection;


