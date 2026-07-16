import { ShieldCheck, Award, Rocket, Users, Star, Clock } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  { icon: ShieldCheck, text: "Govt. of India Recognized (MSME)" },
  { icon: Award, text: "UDYAM-TN-03-0313682" },
  { icon: Rocket, text: "100% Hands-On Projects" },
  { icon: Users, text: "500+ Students Enrolled" },
  { icon: Star, text: "4.9 / 5.0 Student Rating" },
  { icon: Clock, text: "Weekend Intensive Batches" },
];

const TrustBanner = () => {
  return (
    <motion.section
      className="w-full py-3.5 overflow-hidden relative"
      style={{ background: "linear-gradient(90deg, hsl(258 85% 58%), hsl(275 80% 56%), hsl(258 85% 58%))" }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Fade edges */}
      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(258,85%,58%)] via-transparent to-[hsl(258,85%,58%)] z-10 pointer-events-none" />
      <div className="animate-marquee flex items-center gap-10 whitespace-nowrap">
        {[...items, ...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-2.5 shrink-0">
            <div className="w-6 h-6 rounded-md bg-white/20 flex items-center justify-center flex-shrink-0">
              <item.icon size={13} className="text-white" />
            </div>
            <span className="text-sm font-medium text-white/90">{item.text}</span>
            <span className="text-white/30 mx-2">✦</span>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default TrustBanner;
