import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RocketCursor from "@/components/RocketCursor";

const points = [
  "By using Skill Awake's website or enrolling in any program, you agree to these terms.",
  "You must be at least 16 years old to enroll. Minors require parental or guardian consent.",
  "All enrollment fees are clearly mentioned. Fees are non-refundable once training has begun.",
  "Discounted offers (e.g., ₹99 workshops) are time-limited and subject to availability.",
  "Skill Awake may reschedule or cancel programs. A full refund will be issued in case of cancellation by us.",
  "Certificates are issued only to participants who meet attendance and assessment requirements.",
  "All course materials are proprietary. Sharing or reproducing them without consent is prohibited.",
  "Participants must maintain respectful conduct. Disruptive behavior may result in removal without refund.",
  "Skill Awake is not liable for indirect or consequential damages. Maximum liability equals the amount paid.",
  "We may update these terms at any time. Continued use of our services means you accept the revised terms.",
];

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <RocketCursor />
      <Navbar />

      <main className="pt-28 pb-20 px-4">
        <div className="container max-w-2xl mx-auto">

          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10 group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>

          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              <Shield size={14} />
              Legal
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Terms of Service</h1>
            <p className="text-muted-foreground text-sm">Effective: March 7, 2026 &nbsp;·&nbsp; Skill Awake, UDYAM-TN-03-0313682</p>
          </motion.div>

          <ol className="space-y-4">
            {points.map((point, i) => (
              <motion.li
                key={i}
                className="flex gap-4 items-start"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
              >
                <span className="shrink-0 w-7 h-7 rounded-full gradient-primary-bg flex items-center justify-center text-primary-foreground text-xs font-bold mt-0.5">
                  {i + 1}
                </span>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed">{point}</p>
              </motion.li>
            ))}
          </ol>

          <motion.p
            className="mt-12 text-sm text-muted-foreground border-t border-border/40 pt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Questions? Email us at{" "}
            <a href="mailto:skillawaketech@gmail.com" className="text-primary hover:underline">skillawaketech@gmail.com</a>
          </motion.p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TermsOfService;
