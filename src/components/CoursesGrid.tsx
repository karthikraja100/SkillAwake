import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Globe, Code2, Database, BarChart3, Brain, Server, Layers, Settings2, ExternalLink, Star, ArrowRight,
} from "lucide-react";

const courses = [
  {
    icon: Globe,
    title: "Web Design Fundamentals",
    desc: "HTML, CSS & JavaScript essentials to build stunning websites from scratch.",
    badge: "₹199",
    badgeNote: "₹99 for 1st Years",
    tier: "starter" as const,
    popular: false,
  },
  {
    icon: Code2,
    title: "Core Python Mastery",
    desc: "Master Python fundamentals, data structures, and scripting for automation.",
    badge: "₹199",
    badgeNote: "₹99 for 1st Years",
    tier: "starter" as const,
    popular: true,
  },
  {
    icon: Database,
    title: "Core Java Foundations",
    desc: "OOP, collections, and core Java concepts to build robust applications.",
    badge: "₹499 – ₹899",
    badgeNote: "Core Bootcamp",
    tier: "core" as const,
    popular: false,
  },
  {
    icon: BarChart3,
    title: "Data Analytics & PowerBI",
    desc: "Transform raw data into actionable insights with SQL, Excel & PowerBI.",
    badge: "₹499 – ₹899",
    badgeNote: "Core Bootcamp",
    tier: "core" as const,
    popular: true,
  },
  {
    icon: Brain,
    title: "Advanced Python & ML",
    desc: "Dive into machine learning, NumPy, Pandas, and Scikit-Learn projects.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
  },
  {
    icon: Server,
    title: "Advanced Java & Spring Boot",
    desc: "Build enterprise REST APIs with Spring Boot, JPA, and microservices.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
  },
  {
    icon: Layers,
    title: "Full Stack Web Dev (MERN)",
    desc: "End-to-end web apps with MongoDB, Express, React & Node.js.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: true,
  },
  {
    icon: Settings2,
    title: "ERPNext Implementation",
    desc: "Deploy and customize ERPNext for real-world business process automation.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
  },
];

const tierStyles = {
  starter: {
    gradient: "from-emerald-500/20 via-emerald-400/10 to-transparent",
    iconBg: "bg-gradient-to-br from-emerald-400 to-emerald-600",
    badge: "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
    accentColor: "emerald",
  },
  core: {
    gradient: "from-blue-500/20 via-blue-400/10 to-transparent",
    iconBg: "bg-gradient-to-br from-blue-400 to-blue-600",
    badge: "bg-blue-500/10 text-blue-700 border border-blue-500/20",
    accentColor: "blue",
  },
  premium: {
    gradient: "from-primary/20 via-primary/10 to-transparent",
    iconBg: "gradient-primary-bg",
    badge: "bg-primary/10 text-primary border border-primary/20",
    accentColor: "orange",
  },
};

const CoursesGrid = () => {
  return (
    <section id="courses" className="py-24 px-4 relative">
      <div className="absolute inset-0 dot-pattern opacity-20" />
      <div className="container relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-strong text-xs font-semibold text-muted-foreground mb-4 gradient-border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Star size={12} className="text-primary" />
            CHOOSE YOUR PATH
          </motion.div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Courses & <span className="gradient-text">Bootcamps</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            From beginner workshops to premium tracks — pick your path and start building.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((c, i) => {
            const style = tierStyles[c.tier];
            return (
              <motion.div
                key={c.title}
                className="group relative rounded-2xl border border-border/40 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden gradient-border"
                style={{ background: "var(--gradient-card)" }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                {/* Top gradient accent */}
                <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${style.gradient}`} />

                {/* Background glow */}
                <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${style.gradient} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

                {/* Popular badge */}
                {c.popular && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/15 text-accent text-[10px] font-bold uppercase tracking-wider border border-accent/20">
                      <Star size={10} className="fill-accent" /> Popular
                    </span>
                  </div>
                )}

                <div className="relative z-10 p-6">
                  <div className={`w-12 h-12 rounded-xl ${style.iconBg} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <c.icon size={22} className="text-white" />
                  </div>

                  <h3 className="font-display font-semibold text-lg mb-2 group-hover:text-foreground transition-colors">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{c.desc}</p>

                  <div className="flex items-center gap-2 mb-5">
                    <span className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full ${style.badge}`}>
                      {c.badgeNote}
                    </span>
                    <span className="text-sm font-bold text-foreground">{c.badge}</span>
                  </div>

                  <Button variant="outline" size="sm" className="w-full group-hover:bg-secondary/50 transition-all" asChild>
                    <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
                      Register Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CoursesGrid;
