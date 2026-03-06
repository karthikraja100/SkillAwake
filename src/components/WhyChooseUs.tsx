import { motion } from "framer-motion";
import { Code, Users, Award, CheckCircle2 } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "100% Hands-On Coding",
    desc: "Focus on projects, not just theory. Build real applications from day one.",
    highlights: ["Real-world projects", "Code-along sessions", "Portfolio ready"],
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    desc: "Learn the exact roadmap from industry-experienced mentors who've been there.",
    highlights: ["1-on-1 doubt clearing", "Career guidance", "Industry insights"],
  },
  {
    icon: Award,
    title: "Govt. Recognized Certificates",
    desc: "Enhance your resume and LinkedIn profile with MSME-recognized credentials.",
    highlights: ["Verifiable online", "MSME registered", "LinkedIn worthy"],
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero-bg" />
      <div className="absolute inset-0 dot-pattern opacity-15" />

      <div className="container relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Why <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            We're not just another course platform. Here's what makes Skill Awake different.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="group rounded-2xl p-8 glass-strong gradient-border hover:-translate-y-2 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="w-14 h-14 rounded-2xl gradient-primary-bg flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                <f.icon size={26} className="text-primary-foreground" />
              </div>
              <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{f.desc}</p>

              <ul className="space-y-2">
                {f.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 size={14} className="text-primary shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
