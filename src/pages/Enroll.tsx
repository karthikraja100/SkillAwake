import { motion } from "framer-motion";
import { EnrollForm } from "@/components/EnrollForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RocketCursor from "@/components/RocketCursor";
import { Sparkles, ArrowLeft, ShieldCheck, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";

const trustBadges = [
  { icon: ShieldCheck, text: "MSME Registered" },
  { icon: Award, text: "Govt. Certified" },
  { icon: Users, text: "500+ Students" },
];

const Enroll = () => {
  return (
    <div className="min-h-screen bg-background">
      <RocketCursor />
      <Navbar />

      <main className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 dot-pattern opacity-[0.08]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full blur-[120px]"
          style={{ background: "hsl(258 90% 66% / 0.08)" }} />

        <div className="container max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8 group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-strong text-xs font-semibold text-muted-foreground mb-5 section-label">
              <Sparkles size={12} className="text-primary" />
              JOIN THE FUTURE
            </div>

            <h1 className="font-display text-4xl md:text-6xl font-bold mb-5">
              Start Your <span className="gradient-text">Journey</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed mb-8">
              Fill out the form below to enroll in your chosen course. Our team will
              review your application and get back to you with payment details and batch information.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-3 mb-2">
              {trustBadges.map((b) => (
                <div
                  key={b.text}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-strong border border-white/[0.07] text-xs text-muted-foreground"
                >
                  <b.icon size={12} className="text-primary" />
                  {b.text}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <EnrollForm />
          </motion.div>

          <motion.p
            className="text-center text-sm text-muted-foreground mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            By enrolling, you agree to our{" "}
            <Link to="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            .
          </motion.p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Enroll;
