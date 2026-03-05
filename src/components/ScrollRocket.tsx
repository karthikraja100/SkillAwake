import { motion, useScroll, useTransform } from "framer-motion";
import { Rocket } from "lucide-react";

const ScrollRocket = () => {
  const { scrollYProgress } = useScroll();

  const x = useTransform(scrollYProgress, [0, 1], ["5vw", "85vw"]);
  const y = useTransform(scrollYProgress, [0, 1], ["85vh", "80px"]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-45, -35, -30]);

  return (
    <motion.div
      className="fixed z-40 pointer-events-none"
      style={{ x, y, rotate }}
    >
      <div className="relative">
        <Rocket size={28} className="text-primary drop-shadow-lg" />
        <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full" />
      </div>
    </motion.div>
  );
};

export default ScrollRocket;
