import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRef, useState } from "react";

const techTags = [
  { label: "Java", x: "8%", y: "18%", delay: 0 },
  { label: "Python", x: "82%", y: "22%", delay: 1.5 },
  { label: "Power BI", x: "75%", y: "72%", delay: 3 },
  { label: "AI", x: "12%", y: "68%", delay: 0.8 },
  { label: "Machine Learning", x: "55%", y: "12%", delay: 2.2 },
  { label: "Data Science", x: "20%", y: "82%", delay: 4 },
  { label: "Web Dev", x: "88%", y: "48%", delay: 1 },
  { label: "React", x: "5%", y: "42%", delay: 2.8 },
  { label: "Cloud", x: "65%", y: "85%", delay: 3.5 },
  { label: "SQL", x: "40%", y: "8%", delay: 1.8 },
];

const HeroSection = () => {
  const ref = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Video Background */}
      {!videoFailed && (
        <video
          autoPlay
          muted
          loop
          playsInline
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 w-full h-full object-cover z-0"
          poster=""
        >
          <source src="/videos/rocket-hero.mp4" type="video/mp4" />
        </video>
      )}

      {/* Static fallback background */}
      {videoFailed && (
        <div className="absolute inset-0 z-0 mesh-gradient noise">
          <motion.div
            className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[100px]"
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-accent/8 blur-[100px]"
            animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      )}

      {/* Dark gradient overlay for readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      {/* Floating tech tags */}
      <div className="absolute inset-0 z-[2] pointer-events-none hidden sm:block">
        {techTags.map((tag) => (
          <motion.div
            key={tag.label}
            className="absolute px-3 py-1.5 rounded-full border border-primary/30 bg-black/30 backdrop-blur-sm text-xs font-semibold tracking-wide text-primary-foreground/80"
            style={{ left: tag.x, top: tag.y }}
            animate={{
              y: [0, -14, 0, 10, 0],
              x: [0, 8, 0, -6, 0],
              opacity: [0.5, 0.85, 0.5],
            }}
            transition={{
              duration: 8 + tag.delay,
              repeat: Infinity,
              ease: "easeInOut",
              delay: tag.delay,
            }}
          >
            {tag.label}
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <motion.div className="container relative z-10 text-center px-4" style={{ y, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm mb-8">
            <Sparkles size={16} className="text-primary" />
            <span className="font-display tracking-[0.2em] font-semibold text-primary-foreground text-xs">
              CODE . CREATE . CONQUER.
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] mb-6 max-w-5xl mx-auto text-white"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Master Industry-Ready Tech Skills with{" "}
          <span className="gradient-text">Hands-On Bootcamps</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Learn Fullstack, Python, Data Science, and more through hands-on, project-based bootcamps.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button variant="hero" size="xl" className="relative" asChild>
            <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
              Start Learning <ArrowRight size={20} />
            </a>
          </Button>
          <Button variant="glass" size="lg" asChild>
            <a href="#courses">
              View Bootcamps
            </a>
          </Button>
        </motion.div>
      </motion.div>

      {/* Bottom fade to background */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
    </section>
  );
};

export default HeroSection;
