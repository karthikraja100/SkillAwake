import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const TrustBanner = () => {
  return (
    <motion.section
      className="w-full gradient-primary-bg py-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="container flex items-center justify-center gap-3 text-center px-4">
        <ShieldCheck size={22} className="text-primary-foreground shrink-0" />
        <p className="text-sm md:text-base font-medium text-primary-foreground">
          Recognized by the Government of India&nbsp;|&nbsp;MSME Udyam Reg: UDYAM-TN-03-0313682
        </p>
      </div>
    </motion.section>
  );
};

export default TrustBanner;
