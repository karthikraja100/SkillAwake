import { ShieldCheck, Award, Users, Rocket } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: ShieldCheck, text: "Govt. of India Recognized (MSME)" },
  { icon: Award, text: "UDYAM-TN-03-0313682" },
  { icon: Users, text: "500+ Students Trained" },
  { icon: Rocket, text: "100% Hands-On Projects" },
];

const TrustBanner = () => {
  return (
    <motion.section
      className="w-full gradient-primary-bg py-3 overflow-hidden relative"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-primary-foreground shrink-0">
            <item.icon size={16} />
            <span className="text-sm font-medium">{item.text}</span>
            <span className="text-primary-foreground/40 mx-4">•</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default TrustBanner;
