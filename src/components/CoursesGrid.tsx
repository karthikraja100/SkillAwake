import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Globe, Code2, Database, BarChart3, Brain, Server, Layers, Settings2,
  Star, ArrowRight, Sparkles, Crown, Rocket, Clock, Users, CheckCircle2,
} from "lucide-react";
import { useState, useRef, MouseEvent } from "react";

const courses = [
  {
    icon: Globe,
    title: "Web Design Fundamentals",
    desc: "HTML, CSS & JavaScript essentials to build stunning websites from scratch.",
    badge: "₹1,499",
    badgeNote: "₹749 for 1st Yr Students",
    tier: "starter" as const,
    popular: false,
    duration: "4 Weeks",
    level: "Beginner",
    highlights: ["HTML5 & CSS3", "Responsive Design", "JavaScript Basics"],
  },
  {
    icon: Code2,
    title: "Core Python Mastery",
    desc: "Master Python fundamentals, data structures, and scripting for automation.",
    badge: "₹1,499",
    badgeNote: "₹749 for 1st Yr Students",
    tier: "starter" as const,
    popular: true,
    duration: "4 Weeks",
    level: "Beginner",
    highlights: ["Python Basics", "Data Structures", "Automation Scripts"],
  },
  {
    icon: Database,
    title: "Core Java Foundations",
    desc: "OOP, collections, and core Java concepts to build robust applications.",
    badge: "₹2,999",
    badgeNote: "Core Bootcamp",
    tier: "core" as const,
    popular: false,
    duration: "6 Weeks",
    level: "Intermediate",
    highlights: ["OOP Concepts", "Collections", "Exception Handling"],
  },
  {
    icon: BarChart3,
    title: "Data Analytics & PowerBI",
    desc: "Transform raw data into actionable insights with SQL, Excel & PowerBI.",
    badge: "₹2,999",
    badgeNote: "Core Bootcamp",
    tier: "core" as const,
    popular: true,
    duration: "6 Weeks",
    level: "Intermediate",
    highlights: ["SQL Queries", "Excel Advanced", "PowerBI Dashboards"],
  },
  {
    icon: Brain,
    title: "Advanced Python & ML",
    desc: "Dive into machine learning, NumPy, Pandas, and Scikit-Learn projects.",
    badge: "₹4,999",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
    duration: "8 Weeks",
    level: "Advanced",
    highlights: ["NumPy & Pandas", "Scikit-Learn", "ML Projects"],
  },
  {
    icon: Server,
    title: "Advanced Java & Spring Boot",
    desc: "Build enterprise REST APIs with Spring Boot, JPA, and microservices.",
    badge: "₹4,999",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
    duration: "8 Weeks",
    level: "Advanced",
    highlights: ["Spring Boot", "REST APIs", "Microservices"],
  },
  {
    icon: Layers,
    title: "Full Stack Web Dev (MERN)",
    desc: "End-to-end web apps with MongoDB, Express, React & Node.js.",
    badge: "₹5,999",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: true,
    duration: "10 Weeks",
    level: "Advanced",
    highlights: ["MongoDB", "React.js", "Node.js"],
  },
  {
    icon: Settings2,
    title: "ERPNext Implementation",
    desc: "Deploy and customize ERPNext for real-world business process automation.",
    badge: "₹4,999",
    badgeNote: "Premium Track",
    tier: "premium" as const,
    popular: false,
    duration: "8 Weeks",
    level: "Advanced",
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
    iconGradient: "from-emerald-400 to-green-600",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    levelColor: "text-emerald-400",
    dotColor: "bg-emerald-500",
    glowColor: "hsl(152 70% 50%)",
    borderGlow: "linear-gradient(135deg, #22c55e, #16a34a)",
    activeTabBg: "from-emerald-500 to-green-600",
  },
  core: {
    iconGradient: "from-sky-400 to-blue-600",
    badge: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    levelColor: "text-blue-400",
    dotColor: "bg-blue-500",
    glowColor: "hsl(210 90% 60%)",
    borderGlow: "linear-gradient(135deg, #3b82f6, #2563eb)",
    activeTabBg: "from-sky-500 to-blue-600",
  },
  premium: {
    iconGradient: "from-violet-500 to-purple-700",
    badge: "bg-primary/10 text-primary border border-primary/20",
    levelColor: "text-primary",
    dotColor: "bg-primary",
    glowColor: "hsl(258 90% 66%)",
    borderGlow: "var(--gradient-primary)",
    activeTabBg: "from-violet-500 to-purple-700",
  },
};

// 3D tilt card
const TiltCard = ({
  children,
  className,
  style: cardStyle,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 300,
    damping: 30,
  });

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
      style={{ rotateX, rotateY, transformPerspective: 900, ...cardStyle }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const CoursesGrid = () => {
  const [activeTier, setActiveTier] = useState<string>("all");
  const filtered = activeTier === "all" ? courses : courses.filter((c) => c.tier === activeTier);

  return (
    <section id="courses" className="py-28 px-4 relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 dot-pattern opacity-[0.08]" />

      <div className="container relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label mb-5 mx-auto">
            <Sparkles size={12} />
            CHOOSE YOUR PATH
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Courses &{" "}
            <span className="gradient-text">Bootcamps</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
            From beginner workshops to premium tracks — pick your level and start building real projects.
          </p>
        </motion.div>

        {/* Tier Filter Tabs */}
        <motion.div
          className="flex justify-center mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl glass-strong border border-white/[0.07]">
            {tiers.map((t) => {
              const Icon = t.icon;
              const isActive = activeTier === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setActiveTier(t.key)}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "text-white shadow-lg"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTierBg"
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${
                        t.key === "all"
                          ? "from-violet-500 to-purple-700"
                          : tierStyles[t.key as keyof typeof tierStyles].activeTabBg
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

        {/* Course Cards */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((c, i) => {
            const style = tierStyles[c.tier];
            return (
              <motion.div
                key={c.title}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <TiltCard className="group relative rounded-2xl overflow-hidden h-full card-premium">
                  {/* Hover glow border */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      padding: "1.5px",
                      background: style.borderGlow,
                      WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMaskComposite: "xor",
                      maskComposite: "exclude",
                    }}
                  />

                  {/* Inner glow on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-2xl"
                    style={{
                      background: `radial-gradient(ellipse at top right, ${style.glowColor}18, transparent 70%)`,
                    }}
                  />

                  {/* Popular badge */}
                  {c.popular && (
                    <div className="absolute top-3.5 right-3.5 z-20">
                      <motion.span
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm"
                        style={{
                          background: "linear-gradient(135deg, hsl(45 96% 58% / 0.15), hsl(35 95% 55% / 0.1))",
                          color: "hsl(45 96% 58%)",
                          border: "1px solid hsl(45 96% 58% / 0.25)",
                        }}
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Star size={9} className="fill-current" /> Popular
                      </motion.span>
                    </div>
                  )}

                  <div className="relative z-10 p-6 flex flex-col h-full">
                    {/* Icon */}
                    <div className="mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${style.iconGradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300`}
                      >
                        <c.icon size={22} className="text-white" />
                      </div>
                    </div>

                    {/* Meta row */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                        <Clock size={10} />
                        {c.duration}
                      </span>
                      <span className="text-border">•</span>
                      <span className={`text-[11px] font-semibold ${style.levelColor}`}>
                        {c.level}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-[1.05rem] mb-2 text-foreground leading-snug">
                      {c.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">
                      {c.desc}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-1.5 mb-5">
                      {c.highlights.map((h) => (
                        <div key={h} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 size={11} className={style.levelColor} />
                          {h}
                        </div>
                      ))}
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-white/[0.06] mb-4" />

                    {/* Price row */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full ${style.badge}`}>
                        {c.badgeNote}
                      </span>
                      <span className="text-xl font-black font-display gradient-text">
                        {c.badge}
                      </span>
                    </div>

                    {/* CTA */}
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full border-border hover:border-primary/40 hover:bg-primary/8 hover:text-primary transition-all duration-300"
                      asChild
                    >
                      <Link to={`/enroll?course=${encodeURIComponent(c.title)}`}>
                        Register Now{" "}
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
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
