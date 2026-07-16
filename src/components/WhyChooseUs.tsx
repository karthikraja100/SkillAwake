import { motion, useInView } from "framer-motion";
import { Code, Users, Award, CheckCircle2, TrendingUp, Trophy, BookOpen } from "lucide-react";
import { useRef, useEffect, useState } from "react";

// Animated counter hook
function useCounter(target: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

const bigStats = [
  { value: 500, suffix: "+", label: "Students Enrolled", icon: Users },
  { value: 95, suffix: "%", label: "Satisfaction Rate", icon: Trophy },
  { value: 8, suffix: "+", label: "Live Courses", icon: BookOpen },
  { value: 100, suffix: "%", label: "Hands-On Projects", icon: TrendingUp },
];

const features = [
  {
    icon: Code,
    title: "100% Hands-On Coding",
    desc: "Focus on projects, not just theory. Build real applications from day one with guided code-along sessions.",
    highlights: ["Real-world projects", "Code-along sessions", "Portfolio ready"],
    color: "from-emerald-400 to-green-600",
    glow: "hsl(152 70% 50%)",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    desc: "Learn from industry-experienced mentors who provide 1-on-1 guidance, career advice, and real insights.",
    highlights: ["1-on-1 doubt clearing", "Career guidance", "Industry insights"],
    color: "from-sky-400 to-blue-600",
    glow: "hsl(210 90% 60%)",
  },
  {
    icon: Award,
    title: "Govt. Recognized Certificates",
    desc: "Enhance your resume with MSME-registered, verifiable certificates that recruiters respect.",
    highlights: ["Verifiable online", "MSME registered", "LinkedIn worthy"],
    color: "from-violet-500 to-purple-700",
    glow: "hsl(258 90% 66%)",
  },
];

const WhyChooseUs = () => {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });

  return (
    <section id="why-us" className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 dot-pattern opacity-[0.08]" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label mb-5 mx-auto">
            <Trophy size={12} />
            WHY SKILL AWAKE
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Why <span className="gradient-text">Choose Us</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            We're not just another course platform. Here's what makes Skill Awake different.
          </p>
        </motion.div>

        {/* Big Stats Row */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {bigStats.map((s, i) => {
            const count = useCounter(s.value, statsInView);
            return (
              <motion.div
                key={s.label}
                className="rounded-2xl p-6 text-center card-premium"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-xl gradient-primary-bg flex items-center justify-center mx-auto mb-4">
                  <s.icon size={18} className="text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-black font-display stat-value mb-1">
                  {count}{s.suffix}
                </div>
                <div className="text-xs text-muted-foreground font-medium">{s.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="group rounded-2xl p-8 card-premium gradient-border relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-2xl"
                style={{
                  background: `radial-gradient(ellipse at top left, ${f.glow}12, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                >
                  <f.icon size={26} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-xl mb-3">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5">{f.desc}</p>

                <ul className="space-y-2.5">
                  {f.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 size={14} className="text-primary shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
