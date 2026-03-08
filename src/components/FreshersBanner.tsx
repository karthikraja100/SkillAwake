import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, Zap, ArrowRight } from "lucide-react";

const FreshersBanner = () => {
  return (
    <section className="py-20 px-4">
      <motion.div
        className="container max-w-5xl mx-auto rounded-3xl p-10 md:p-14 relative overflow-hidden gradient-border"
        style={{ background: "var(--gradient-card)" }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Decorative orbs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-accent/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-primary/10 rounded-full blur-[80px]" />
        <div className="absolute inset-0 dot-pattern opacity-20" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          {/* Left: visual */}
          <div className="shrink-0">
            <motion.div
              className="w-28 h-28 rounded-[50%] gradient-primary-bg flex items-center justify-center shadow-2xl relative"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <GraduationCap size={44} className="text-primary-foreground drop-shadow-md" />

              {/* Rotating 50% Badge container */}
              <motion.div
                className="absolute w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                {/* 50% Badge */}
                <motion.div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-sm font-bold shadow-lg border-4 border-background"
                  animate={{ rotate: -360 }} /* Counter-rotate to stay upright */
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  50%
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: content */}
          <div className="text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/15 text-accent text-sm font-semibold mb-4">
              <Zap size={14} />
              1st Year Clg Students
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Start your journey for{" "}
              <span className="gradient-text">just ₹99!</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-6 max-w-lg">
              Unlock beginner HTML/CSS or Core Python weekend workshops at a flat 50% discount.{" "}
              <span className="text-muted-foreground/60 line-through">₹199</span>
            </p>

            <Button variant="accent" size="lg" asChild>
              <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
                Claim ₹99 Offer <ArrowRight size={18} />
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FreshersBanner;
