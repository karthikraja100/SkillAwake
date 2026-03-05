import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GraduationCap, Zap } from "lucide-react";

const FreshersBanner = () => {
  return (
    <section className="py-16 px-4">
      <motion.div
        className="container max-w-4xl mx-auto rounded-2xl p-8 md:p-12 relative overflow-hidden border border-accent/30"
        style={{ background: "var(--gradient-card)" }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent text-sm font-semibold mb-6">
            <GraduationCap size={16} />
            Freshers' Special
          </div>

          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            1st Year College Student?{" "}
            <span className="gradient-text">Start your journey for just ₹99!</span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Unlock our beginner HTML/CSS or Core Python weekend workshops at a flat 50% Freshers Discount{" "}
            <span className="text-muted-foreground/70">(Standard Price: ₹199)</span>.
          </p>

          <Button variant="accent" size="lg" asChild>
            <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
              <Zap size={18} />
              Claim ₹99 Offer
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

export default FreshersBanner;
