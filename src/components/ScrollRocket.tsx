import { motion, useScroll, useTransform } from "framer-motion";
import { Rocket } from "lucide-react";

const ScrollRocket = () => {
  const { scrollYProgress } = useScroll();

  const x = useTransform(scrollYProgress, [0, 1], ["85vw", "10vw"]);
  const y = useTransform(scrollYProgress, [0, 1], ["120px", "90vh"]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [135, 160, 180]);

  return (
    <motion.div
      className="fixed z-40 pointer-events-none"
      style={{ x, y, rotate }}
    >
      <div className="relative">
        <Rocket size={28} className="text-primary drop-shadow-lg" />
        <div className="absolute inset-0 bg-primary/30 blur-lg rounded-full" />
      </div>
    </motion.div>
  );
};

export default ScrollRocket;
