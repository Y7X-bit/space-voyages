import { motion, useScroll, useTransform } from "framer-motion";

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[70] h-[2px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, rgba(255,255,255,0.9), rgba(180,210,255,0.6))",
        boxShadow: "0 0 8px rgba(200,220,255,0.6)",
      }}
    />
  );
};

export default ScrollProgress;
