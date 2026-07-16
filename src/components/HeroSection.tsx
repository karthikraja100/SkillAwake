import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Users, BookOpen, Star, Award } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import RocketAnimation from "./RocketAnimation";

const stats = [
  { icon: Users, value: "500+", label: "Students Enrolled" },
  { icon: BookOpen, value: "8+", label: "Live Courses" },
  { icon: Star, value: "4.9", label: "Average Rating" },
  { icon: Award, value: "MSME", label: "Govt. Certified" },
];

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 mesh-gradient noise"
    >
      {/* Hero top glow */}
      <div className="absolute inset-0 hero-glow pointer-events-none" />

      {/* Animated ambient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]"
          animate={{ x: [0, 50, 0], y: [0, -40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] rounded-full"
          style={{ background: "hsl(275 80% 60% / 0.08)" }}
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-2/3 left-1/3 w-[400px] h-[400px] rounded-full"
          style={{ background: "hsl(190 80% 50% / 0.05)" }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Dot grid */}
        <div className="absolute inset-0 dot-pattern opacity-20" />
      </div>

      <RocketAnimation />

      <motion.div
        className="container relative z-10 text-center px-4"
        style={{ y, opacity }}
      >
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-strong gradient-border">
            <Sparkles size={15} className="text-primary" />
            <span className="font-semibold text-xs tracking-[0.2em] gradient-text">
              CODE · CREATE · CONQUER
            </span>
          </div>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] mb-6 max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Master Industry-Ready{" "}
          <br className="hidden sm:block" />
          Tech Skills with{" "}
          <span className="gradient-text relative">
            Hands-On Bootcamps
            <motion.span
              className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full gradient-primary-bg"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 1, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
            />
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Learn Fullstack, Python, Data Science, and more through hands-on,
          project-based bootcamps — built for real-world success.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
        >
          <Button variant="hero" size="xl" asChild>
            <Link to="/enroll">
              Start Learning <ArrowRight size={20} />
            </Link>
          </Button>
          <Button variant="glass" size="lg" asChild>
            <a href="#courses">View Bootcamps</a>
          </Button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          className="inline-flex flex-wrap justify-center gap-px glass-strong rounded-2xl overflow-hidden border border-white/[0.06]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex items-center gap-3 px-6 py-4 ${
                i < stats.length - 1 ? "border-r border-white/[0.06]" : ""
              }`}
            >
              <div className="w-8 h-8 rounded-lg gradient-primary-bg flex items-center justify-center flex-shrink-0">
                <stat.icon size={15} className="text-white" />
              </div>
              <div className="text-left">
                <div className="text-base font-bold font-display gradient-text leading-none">
                  {stat.value}
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5 whitespace-nowrap">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
    </section>
  );
};

export default HeroSection;
