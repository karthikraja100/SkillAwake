import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Lock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RocketCursor from "@/components/RocketCursor";

const points = [
  "We collect your name, email, phone number, and institution name when you enroll through our forms.",
  "Payment reference numbers are collected. We do not store full card or banking details.",
  "We automatically collect basic usage data (IP address, browser type, pages visited) via cookies.",
  "Your data is used only to process enrollment, send program updates, issue certificates, and improve our services.",
  "We do not sell, rent, or share your personal information with third parties for marketing purposes.",
  "Data may be shared with trusted service providers (e.g., payment processors) or as required by law.",
  "You may request access, correction, or deletion of your personal data at any time by contacting us.",
  "We use cookies to improve your browsing experience. You may disable them in your browser settings.",
  "We take reasonable security measures to protect your data, but cannot guarantee absolute security online.",
  "This policy may be updated periodically. Continued use of our services implies acceptance of the latest version.",
];

const PrivacyPolicy = () => {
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
              <Lock size={14} />
              Legal
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">Privacy Policy</h1>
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

export default PrivacyPolicy;
