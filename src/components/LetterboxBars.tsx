import { motion } from "framer-motion";

const LetterboxBars = () => (
  <>
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] bg-black h-[8vh] pointer-events-none"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
    />
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-[60] bg-black h-[8vh] pointer-events-none"
      initial={{ y: 0 }}
      animate={{ y: "100%" }}
      transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
    />
  </>
);

export default LetterboxBars;
