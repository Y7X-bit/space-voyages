import { motion } from "framer-motion";
import { CheckCircle, HeartPulse, Satellite } from "lucide-react";

const safetyPillars = [
  {
    icon: CheckCircle,
    title: "Triple-Redundant Systems",
    desc: "Every critical system operates across three independent stacks for continuous reliability.",
  },
  {
    icon: HeartPulse,
    title: "Continuous Mission Control",
    desc: "Certified specialists monitor telemetry, crew biometrics, and trajectories around the clock.",
  },
  {
    icon: Satellite,
    title: "Emergency Intercept Protocol",
    desc: "Standby rescue vessels remain positioned for rapid intercept during active missions.",
  },
];

const SafetySection = () => {
  return (
    <section className="relative z-10 px-6 lg:px-16 py-12">
      <div className="grid md:grid-cols-3 gap-4">
        {safetyPillars.map((item, index) => (
          <motion.div
            key={item.title}
            className=" rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
          >
            <div className="rounded-xl w-10 h-10 border border-white/20 flex items-center justify-center mb-4">
              <item.icon className="h-4 w-4 text-white/80" />
            </div>
            <h3 className="text-white text-base font-semibold font-body">{item.title}</h3>
            <p className="mt-2 text-white/65 text-sm font-body leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SafetySection;

