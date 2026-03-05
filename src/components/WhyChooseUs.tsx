import { motion } from "framer-motion";
import { Code, Users, Award } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "100% Hands-On Coding",
    desc: "Focus on projects, not just theory. Build real applications from day one.",
  },
  {
    icon: Users,
    title: "Mentorship by Seniors",
    desc: "Learn the exact roadmap from M.Sc. Software Systems experts who've been there.",
  },
  {
    icon: Award,
    title: "Govt. Recognized Certificates",
    desc: "Enhance your resume and LinkedIn profile with MSME-recognized credentials.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-20 px-4 border-t border-border/30">
      <div className="container">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Why <span className="gradient-text">Choose Us</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="rounded-2xl p-8 border border-border/50 text-center hover:border-primary/30 transition-all duration-300"
              style={{ background: "var(--gradient-card)" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl gradient-primary-bg flex items-center justify-center mx-auto mb-5">
                <f.icon size={26} className="text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
