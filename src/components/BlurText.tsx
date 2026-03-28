import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
  animateBy?: "words" | "chars";
  direction?: "top" | "bottom";
}

const BlurText = ({
  text,
  className = "",
  delay = 100,
  animateBy = "words",
  direction = "bottom",
}: BlurTextProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const tokens = animateBy === "words" ? text.split(" ") : text.split("");

  const initialY = direction === "bottom" ? 50 : -50;

  const stepVariants = {
    hidden: {
      filter: "blur(10px)",
      opacity: 0,
      y: initialY,
    },
    mid: {
      filter: "blur(5px)",
      opacity: 0.5,
      y: direction === "bottom" ? -5 : 5,
    },
    visible: {
      filter: "blur(0px)",
      opacity: 1,
      y: 0,
    },
  };

  return (
    <div ref={ref} className={`flex flex-wrap ${className}`}>
      {tokens.map((token, i) => (
        <motion.span
          key={i}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          variants={stepVariants}
          transition={{
            duration: 0.35 * 2,
            delay: (i * delay) / 1000,
            ease: "easeOut",
            times: [0, 0.5, 1],
          }}
          style={{ display: "inline-block", marginRight: animateBy === "words" ? "0.25em" : "0" }}
        >
          {token}
        </motion.span>
      ))}
    </div>
  );
};

export default BlurText;
