import { motion } from "framer-motion";

const partners = [
  "Aeon Systems",
  "Vela Dynamics",
  "Apex Orbital",
  "Novaris",
  "Astra Labs",
  "Zenith Corp",
  "Orion Foundry",
  "Fluxion",
];

const PartnersBar = () => {
  return (
    <motion.div
      className="flex flex-col items-center pb-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex items-center flex-wrap justify-center gap-8 md:gap-14 px-4">
        {partners.map((name, i) => (
          <motion.span
            key={name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.05, duration: 0.35 }}
            className="text-xl md:text-2xl font-heading italic text-white/70 tracking-tight select-none"
          >
            {name}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
};

export default PartnersBar;
