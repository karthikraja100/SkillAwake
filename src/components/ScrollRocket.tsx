import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

const ScrollRocket = () => {
  return (
    <motion.div
      className="fixed z-40 pointer-events-none"
      animate={{
        x: ["5vw", "45vw", "85vw", "45vw", "5vw"],
        y: ["85vh", "40vh", "80px", "40vh", "85vh"],
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <motion.div
        animate={{ rotate: [-45, -30, -45, -60, -45] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      >
        <Rocket size={28} className="text-primary drop-shadow-lg" />
        <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full" />
      </motion.div>
    </motion.div>
  );
};

export default ScrollRocket;
