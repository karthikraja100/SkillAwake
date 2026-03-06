import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Globe, Code2, Database, BarChart3, Brain, Server, Layers, Settings2, ExternalLink,
} from "lucide-react";

const courses = [
  {
    icon: Globe,
    title: "Web Design Fundamentals",
    desc: "HTML, CSS & JavaScript essentials to build stunning websites from scratch.",
    badge: "₹199",
    badgeNote: "₹99 for 1st Years",
    badgeClass: "bg-primary/20 text-primary",
  },
  {
    icon: Code2,
    title: "Core Python Mastery",
    desc: "Master Python fundamentals, data structures, and scripting for automation.",
    badge: "₹199",
    badgeNote: "₹99 for 1st Years",
    badgeClass: "bg-primary/20 text-primary",
  },
  {
    icon: Database,
    title: "Core Java Foundations",
    desc: "OOP, collections, and core Java concepts to build robust applications.",
    badge: "₹499 – ₹899",
    badgeNote: "Core Bootcamp",
    badgeClass: "bg-cyan-glow/20 text-cyan-glow",
  },
  {
    icon: BarChart3,
    title: "Data Analytics & PowerBI",
    desc: "Transform raw data into actionable insights with SQL, Excel & PowerBI.",
    badge: "₹499 – ₹899",
    badgeNote: "Core Bootcamp",
    badgeClass: "bg-cyan-glow/20 text-cyan-glow",
  },
  {
    icon: Brain,
    title: "Advanced Python & ML",
    desc: "Dive into machine learning, NumPy, Pandas, and Scikit-Learn projects.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    badgeClass: "bg-accent/20 text-accent",
  },
  {
    icon: Server,
    title: "Advanced Java & Spring Boot",
    desc: "Build enterprise REST APIs with Spring Boot, JPA, and microservices.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    badgeClass: "bg-accent/20 text-accent",
  },
  {
    icon: Layers,
    title: "Full Stack Web Dev (MERN)",
    desc: "End-to-end web apps with MongoDB, Express, React & Node.js.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    badgeClass: "bg-accent/20 text-accent",
  },
  {
    icon: Settings2,
    title: "ERPNext Implementation",
    desc: "Deploy and customize ERPNext for real-world business process automation.",
    badge: "₹1,499+",
    badgeNote: "Premium Track",
    badgeClass: "bg-accent/20 text-accent",
  },
];

const CoursesGrid = () => {
  return (
    <section id="courses" className="py-20 px-4">
      <div className="container">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Courses & <span className="gradient-text">Bootcamps</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From beginner workshops to premium tracks — pick your path and start building.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {courses.map((c, i) => (
            <motion.div
              key={c.title}
              className="group rounded-2xl p-6 border border-border/50 hover:border-primary/40 transition-all duration-300 hover:glow-orange"
              style={{ background: "var(--gradient-card)" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div className="w-11 h-11 rounded-xl gradient-primary-bg flex items-center justify-center mb-4">
                <c.icon size={20} className="text-primary-foreground" />
              </div>

              <h3 className="font-display font-semibold text-lg mb-2">{c.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{c.desc}</p>

              <div className="mb-5">
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${c.badgeClass}`}>
                  {c.badgeNote} — {c.badge}
                </span>
              </div>

              <Button variant="outline" size="sm" className="w-full group-hover:border-primary/50" asChild>
                <a href="https://forms.google.com" target="_blank" rel="noopener noreferrer">
                  Register via Form <ExternalLink size={14} />
                </a>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesGrid;
