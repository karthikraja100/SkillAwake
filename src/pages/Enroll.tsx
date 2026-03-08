import { motion } from "framer-motion";
import { EnrollForm } from "@/components/EnrollForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RocketCursor from "@/components/RocketCursor";
import { Sparkles, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Enroll = () => {
  return (
    <div className="min-h-screen bg-background">
      <RocketCursor />
      <Navbar />
      
      <main className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 dot-pattern opacity-10" />
        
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

            <motion.div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-strong text-xs font-semibold text-muted-foreground mb-5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Sparkles size={12} className="text-primary" />
              JOIN THE FUTURE
            </motion.div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Start Your <span className="gradient-text">Journey</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Fill out the form below to enroll in your chosen course. Our team will review your application and get back to you with payment details and batch information.
            </p>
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
            By enrolling, you agree to our <Link to="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
          </motion.p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Enroll;
