import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, Zap, ArrowRight, Sparkles } from "lucide-react";

const FreshersBanner = () => {
  return (
    <section className="py-20 px-4">
      <motion.div
        className="container max-w-5xl mx-auto rounded-3xl relative overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          background: "linear-gradient(135deg, hsl(258 85% 97%) 0%, hsl(275 80% 97%) 50%, hsl(258 85% 98%) 100%)",
          border: "1px solid hsl(258 85% 60% / 0.18)",
          boxShadow: "0 8px 40px -12px hsl(258 85% 60% / 0.18), 0 2px 8px hsl(222 47% 11% / 0.05)",
        }}
      >
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-[100px]"
          style={{ background: "hsl(45 96% 70% / 0.18)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full blur-[80px]"
          style={{ background: "hsl(258 85% 70% / 0.14)" }} />
        <div className="absolute inset-0 dot-pattern opacity-[0.06]" />

        <div className="relative z-10 p-10 md:p-14 flex flex-col md:flex-row items-center gap-10">
          {/* Visual — graduation cap orb */}
          <div className="shrink-0">
            <motion.div
              className="relative w-32 h-32 rounded-full gradient-primary-bg flex items-center justify-center shadow-2xl glow-primary"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <GraduationCap size={52} className="text-white drop-shadow-lg" />

              {/* Orbit badge */}
              <motion.div
                className="absolute w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <motion.div
                  className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center text-sm font-black border-4 border-background shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, hsl(45 96% 58%), hsl(35 95% 55%))",
                    color: "hsl(222 47% 8%)",
                  }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  50%
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5 section-label-gold">
              <Zap size={13} />
              Exclusive for 1st Year College Students
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Start your journey for{" "}
              <span className="gradient-text-gold">just ₹749!</span>
            </h2>

            <p className="text-muted-foreground text-lg mb-2 max-w-lg leading-relaxed">
              Unlock beginner HTML/CSS or Core Python weekend workshops at a flat{" "}
              <strong className="text-foreground/80">50% discount</strong>.
            </p>
            <p className="text-muted-foreground/60 text-sm mb-7 line-through">
              Regular price: ₹1,499
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 md:justify-start justify-center">
              <Button variant="accent" size="lg" asChild>
                <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
                  Claim ₹749 Offer <ArrowRight size={18} />
                </a>
              </Button>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles size={14} className="text-primary" />
                <span>Limited seats per batch</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FreshersBanner;
