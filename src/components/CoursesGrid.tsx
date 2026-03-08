import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Globe, Code2, Database, BarChart3, Brain, Server, Layers, Settings2, Star, ArrowRight, Sparkles, Crown, Rocket,
} from "lucide-react";
import { useState, useRef, MouseEvent } from "react";

const courses = [
  {
    icon: Globe,
    title: "Web Design Fundamentals",
    desc: "HTML, CSS & JavaScript essentials to build stunning websites from scratch.",
    badge: "₹199",
    badgeNote: "₹99 for 1st Yr Clg Students",
    tier: "starter" as const,
    popular: false,
    highlights: ["HTML5 & CSS3", "Responsive Design", "JavaScript Basics"],
  },
  {
    icon: Code2,
    title: "Core Python Mastery",
    desc: "Master Python fundamentals, data structures, and scripting for automation.",
    badge: "₹199",
    badgeNote: "₹99 for 1st Yr Clg Students",
    tier: "starter" as const,
    popular: true,
    highlights: ["Python Basics", "Data Structures", "Automation Scripts"],
  },
  {
    icon: Database,
    title: "Core Java Foundations",
    desc: "OOP, collections, and core Java concepts to build robust applications.",
    badge: "₹899",
    badgeNote: "Core Bootcamp",
    tier: "core" as const,
    popular: false,
    highlights: ["OOP Concepts", "Collections", "Exception Handling"],
  },
  {
    icon: BarChart3,
    title: "Data Analytics & PowerBI",
    desc: "Transform raw data into actionable insights with SQL, Excel & PowerBI.",
    badge: "₹899",
    badgeNote: "Core Bootcamp",
    tier: "core" as const,
    popular: true,
    highlights: ["SQL Queries", "Excel Advanced", "PowerBI Dashboards"],
  },
  {
    icon: Brain,
    title: "Advanced Python & ML",
    desc: "Dive into machine learning, NumPy, Pandas, and Scikit-Learn projects.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
    highlights: ["NumPy & Pandas", "Scikit-Learn", "ML Projects"],
  },
  {
    icon: Server,
    title: "Advanced Java & Spring Boot",
    desc: "Build enterprise REST APIs with Spring Boot, JPA, and microservices.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
    highlights: ["Spring Boot", "REST APIs", "Microservices"],
  },
  {
    icon: Layers,
    title: "Full Stack Web Dev (MERN)",
    desc: "End-to-end web apps with MongoDB, Express, React & Node.js.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: true,
    highlights: ["MongoDB", "React.js", "Node.js"],
  },
  {
    icon: Settings2,
    title: "ERPNext Implementation",
    desc: "Deploy and customize ERPNext for real-world business process automation.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
    highlights: ["ERPNext Setup", "Customization", "Business Automation"],
  },
];

const tiers = [
  { key: "all", label: "All Courses", icon: Sparkles },
  { key: "starter", label: "Starter", icon: Rocket },
  { key: "core", label: "Core", icon: Star },
  { key: "premium", label: "Premium", icon: Crown },
] as const;

const tierStyles = {
  starter: {
    gradient: "from-green-500/20 via-green-400/10 to-transparent",
    iconBg: "bg-gradient-to-br from-green-400 to-green-600",
    badge: "bg-green-500/10 text-green-700 border border-green-500/20",
    tagColor: "text-green-600",
    dotColor: "bg-green-500",
    borderGlow: "linear-gradient(135deg, #22c55e, #16a34a)",
    buttonHover: "group-hover:bg-gradient-to-r group-hover:from-green-500 group-hover:to-green-600 group-hover:text-white group-hover:border-transparent",
    activeTabBg: "bg-gradient-to-r from-green-500 to-green-600",
  },
  core: {
    gradient: "from-blue-500/20 via-blue-400/10 to-transparent",
    iconBg: "bg-gradient-to-br from-blue-400 to-blue-600",
    badge: "bg-blue-500/10 text-blue-700 border border-blue-500/20",
    tagColor: "text-blue-600",
    dotColor: "bg-blue-500",
    borderGlow: "linear-gradient(135deg, #3b82f6, #2563eb)",
    buttonHover: "group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-blue-600 group-hover:text-white group-hover:border-transparent",
    activeTabBg: "bg-gradient-to-r from-blue-500 to-blue-600",
  },
  premium: {
    gradient: "from-primary/20 via-primary/10 to-transparent",
    iconBg: "gradient-primary-bg",
    badge: "bg-primary/10 text-primary border border-primary/20",
    tagColor: "text-primary",
    dotColor: "bg-primary",
    borderGlow: "var(--gradient-primary)",
    buttonHover: "group-hover:gradient-primary-bg group-hover:text-primary-foreground group-hover:border-transparent",
    activeTabBg: "gradient-primary-bg",
  },
};

// 3D tilt card wrapper
const TiltCard = ({ children, className, style: cardStyle }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800, ...cardStyle }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const CoursesGrid = () => {
  const [activeTier, setActiveTier] = useState<string>("all");

  const filtered = activeTier === "all" ? courses : courses.filter(c => c.tier === activeTier);

  return (
    <section id="courses" className="py-28 px-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 dot-pattern opacity-10" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-strong text-xs font-semibold text-muted-foreground mb-5"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Sparkles size={12} className="text-primary" />
            CHOOSE YOUR PATH
          </motion.div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Courses & <span className="gradient-text">Bootcamps</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            From beginner workshops to premium tracks — pick your level and start building.
          </p>
        </motion.div>

        {/* Tier filter tabs */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl glass-strong">
            {tiers.map((t) => {
              const Icon = t.icon;
              const isActive = activeTier === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setActiveTier(t.key)}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${isActive
                    ? "text-primary-foreground shadow-lg"
                    : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTierBg"
                      className={`absolute inset-0 rounded-xl ${t.key === "all" ? "gradient-primary-bg" : tierStyles[t.key as keyof typeof tierStyles].activeTabBg
                        }`}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={14} />
                    <span className="hidden sm:inline">{t.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Course cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7"
        >
          {filtered.map((c, i) => {
            const style = tierStyles[c.tier];
            return (
              <motion.div
                key={c.title}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <TiltCard
                  className="group relative rounded-2xl overflow-hidden h-full"
                  style={{ background: "var(--gradient-card)" }}
                >
                  {/* Animated border glow on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      padding: "1.5px",
                      background: style.borderGlow,
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />

                  {/* Subtle border for default state */}
                  <div className="absolute inset-0 rounded-2xl border border-border/50 group-hover:border-transparent transition-colors duration-500" />

                  {/* Background glow on hover */}
                  <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br ${style.gradient} blur-3xl opacity-0 group-hover:opacity-80 transition-all duration-700`} />
                  <div className={`absolute -bottom-24 -left-24 w-40 h-40 rounded-full bg-gradient-to-tr ${style.gradient} blur-3xl opacity-0 group-hover:opacity-40 transition-all duration-700 delay-100`} />

                  {/* Popular badge */}
                  {c.popular && (
                    <div className="absolute top-4 right-4 z-20">
                      <motion.span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/15 text-accent text-[10px] font-bold uppercase tracking-wider border border-accent/25 backdrop-blur-sm"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Star size={9} className="fill-accent" /> Popular
                      </motion.span>
                    </div>
                  )}

                  <div className="relative z-10 p-6 flex flex-col h-full">
                    {/* Icon */}
                    <div className="mb-5">
                      <div className={`w-12 h-12 rounded-xl ${style.iconBg} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                        <c.icon size={22} className="text-white" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-lg mb-2 text-foreground">
                      {c.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">{c.desc}</p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {c.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md bg-secondary/80 text-muted-foreground"
                        >
                          <span className={`w-1 h-1 rounded-full ${style.dotColor}`} />
                          {h}
                        </span>
                      ))}
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-border/60 mb-4" />

                    {/* Price row */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full ${style.badge}`}>
                        {c.badgeNote}
                      </span>
                      <span className="text-lg font-bold font-display text-foreground">{c.badge}</span>
                    </div>

                    {/* CTA */}
                    <Button
                      variant="outline"
                      size="sm"
                      className={`w-full transition-all duration-300 ${style.buttonHover}`}
                      asChild
                    >
                      <Link to={`/enroll?course=${encodeURIComponent(c.title)}`}>
                        Register Now <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default CoursesGrid;
