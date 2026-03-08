import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import logo from "@/assets/skill-awake-logo.png";

const Footer = () => {
  return (
    <footer id="footer" className="relative overflow-hidden">
      {/* CTA strip */}
      <div className="gradient-primary-bg py-16 px-4 relative">
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <motion.div
          className="container text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Level Up Your Skills?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg mx-auto">
            Join students who are building real-world projects with Skill Awake.
          </p>
          <Button
            size="xl"
            className="bg-white text-foreground hover:bg-white/90 font-bold shadow-2xl hover:scale-105 transition-transform"
            asChild
          >
            <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
              Enroll Now — It's Easy <ArrowRight size={20} />
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Footer content */}
      <div className="bg-foreground/[0.03] border-t border-border/30 py-12 px-4">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Skill Awake" className="h-12 w-auto drop-shadow-md" />
            </div>

            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail size={16} className="text-primary" />
              <span>skillawaketech@gmail.com</span>
            </div>
          </div>

          <div className="border-t border-border/30 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2026 Skill Awake. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
              <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link to="/about" className="hover:text-foreground transition-colors">Contact Us</Link>
              <a href="#" className="hover:text-primary transition-colors font-medium text-primary/80">
                Verify Certificate
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
