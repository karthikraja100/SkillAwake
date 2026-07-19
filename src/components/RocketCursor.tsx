import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Rocket } from "lucide-react";

const RocketCursor = () => {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const [visible, setVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const springConfig = { damping: 25, stiffness: 500, mass: 0.2 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 14);
      cursorY.set(e.clientY - 14);
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const handleDown = () => setIsClicking(true);
    const handleUp = () => setIsClicking(false);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [cursorX, cursorY, visible]);

  return (
    <>
      {/* Glow trail */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none hidden md:block"
        style={{ x: springX, y: springY }}
        animate={{
          opacity: visible ? (isClicking ? 0.6 : 0.3) : 0,
          scale: isClicking ? 0.8 : 1
        }}
        transition={{ type: "spring", stiffness: 500, damping: 25, mass: 0.1 }}
      >
        <div className="w-7 h-7 rounded-full bg-primary blur-md" />
      </motion.div>

      {/* Rocket */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block"
        style={{ x: springX, y: springY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: isClicking ? 0.8 : 1,
          rotate: isClicking ? -15 : 0
        }}
        transition={{ type: "spring", stiffness: 500, damping: 25, mass: 0.1 }}
      >
        <Rocket size={28} className="text-primary drop-shadow-lg -rotate-45" />
      </motion.div>
    </>
  );
};

export default RocketCursor;
