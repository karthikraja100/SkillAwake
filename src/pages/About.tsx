import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Linkedin, MessageCircle, Instagram, Mail, Sparkles, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import RocketCursor from "@/components/RocketCursor";
import logo from "@/assets/skill-awake-logo.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const mentors = [
  { name: "Aravind K", role: "Tech Lead — Fullstack", linkedin: "#" },
  { name: "Dharshini M", role: "Operations Head", linkedin: "#" },
  { name: "Karthik R", role: "ML & Data Science Lead", linkedin: "#" },
  { name: "Priya S", role: "UI/UX & Frontend Lead", linkedin: "#" },
  { name: "Surya V", role: "Backend & DevOps Lead", linkedin: "#" },
  { name: "Nithya J", role: "Community & Outreach", linkedin: "#" },
];

const contactCards = [
  {
    icon: <MessageCircle size={32} />,
    gradient: "from-emerald-400 to-emerald-600",
    glow: "shadow-[0_8px_30px_-10px_hsl(150_60%_40%/0.4)]",
    title: "Chat with Us",
    subtitle: "Instant replies for course queries.",
    href: "https://wa.me/919876543210",
  },
  {
    icon: <Linkedin size={32} />,
    gradient: "from-blue-500 to-blue-700",
    glow: "shadow-[0_8px_30px_-10px_hsl(220_70%_50%/0.4)]",
    title: "Follow Our Journey",
    subtitle: "Connect with the founders and see our professional updates.",
    href: "https://linkedin.com/company/skillawake",
  },
  {
    icon: <Instagram size={32} />,
    gradient: "from-pink-500 via-red-500 to-yellow-500",
    glow: "shadow-[0_8px_30px_-10px_hsl(330_70%_50%/0.4)]",
    title: "Join the Community",
    subtitle: "Behind-the-scenes, coding tips, and workshop updates.",
    href: "https://instagram.com/skillawake",
  },
];

const storyHighlights = [
  "100% hands-on, project-based learning",
  "Govt. of India Registered (UDYAM-TN-03-0313682)",
  "Mentoring in Fullstack, ML, Python & ERPNext",
  "Built by students, for students",
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <RocketCursor />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pt-16 mesh-gradient noise">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[100px]"
            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full bg-accent/8 blur-[100px]"
            animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 dot-pattern opacity-30" />
        </div>
        <div className="container relative z-10 text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-strong text-sm text-muted-foreground mb-8 gradient-border">
              <Sparkles size={16} className="text-primary" />
              <span className="font-display tracking-[0.2em] font-semibold gradient-text text-xs">ABOUT US</span>
            </div>
          </motion.div>
          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            Bridging the Gap Between{" "}
            <span className="gradient-text">Theory & Industry</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            We are a team of six 4th-year seniors dedicated to helping students master real-world tech skills through 100% hands-on bootcamps.
          </motion.p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
      </section>

      {/* Our Story */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 dot-pattern opacity-10" />
        <div className="container grid md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            className="relative rounded-3xl overflow-hidden aspect-[4/3] glass-strong gradient-border"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute inset-0 gradient-primary-bg opacity-10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4">
                <motion.div
                  className="w-24 h-24 mx-auto rounded-2xl bg-primary/15 flex items-center justify-center"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <img src={logo} alt="Skill Awake" className="h-16 w-auto" />
                </motion.div>
                <p className="text-muted-foreground font-display font-semibold text-lg">Team Collaboration</p>
                <p className="text-muted-foreground/60 text-sm">6 engineers, 1 mission</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-strong text-xs font-semibold text-muted-foreground mb-4 gradient-border">
              <Sparkles size={12} className="text-primary" />
              OUR JOURNEY
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Story</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Skill Awake was born out of a simple realization: college curriculum alone isn't enough to crack modern tech interviews.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-8">
              We built the exact platform we wished we had in our 1st year — practical, affordable, and results-driven.
            </p>

            <ul className="space-y-3 mb-8">
              {storyHighlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 size={16} className="text-primary shrink-0" />
                  {h}
                </li>
              ))}
            </ul>

            <Button variant="hero" size="lg" asChild>
              <a href="/#courses">
                Explore Bootcamps <ArrowRight size={18} />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mentors */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero-bg" />
        <div className="absolute inset-0 dot-pattern opacity-15" />

        <div className="container relative z-10 text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-strong text-xs font-semibold text-muted-foreground mb-4 gradient-border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            THE TEAM
          </motion.div>
          <motion.h2
            className="font-display text-3xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Meet Your <span className="gradient-text">Mentors</span>
          </motion.h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Six passionate engineers building the future of tech education.
          </p>
        </div>

        <div className="container relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentors.map((m, i) => (
            <motion.div
              key={m.name}
              className="glass-strong rounded-2xl p-8 text-center group hover:-translate-y-2 transition-all duration-500 gradient-border"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div
                className="w-24 h-24 mx-auto rounded-full gradient-primary-bg mb-5 flex items-center justify-center text-primary-foreground font-display text-2xl font-bold shadow-xl relative"
                whileHover={{ scale: 1.1 }}
              >
                {m.name.split(" ").map((n) => n[0]).join("")}
                <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-[pulse-ring_2s_ease-out_infinite]" />
              </motion.div>
              <h3 className="font-display text-xl font-bold mb-1">{m.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">{m.role}</p>
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline font-medium"
              >
                <Linkedin size={16} /> Connect
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="container relative z-10 text-center mb-16">
          <motion.h2
            className="font-display text-3xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Let's Build Something{" "}
            <span className="gradient-text">Great Together</span>
          </motion.h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have questions about a bootcamp? Want to partner with us? Reach out!
          </p>
        </div>

        <div className="container relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactCards.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-strong rounded-2xl p-8 text-center group hover:-translate-y-3 transition-all duration-500 block gradient-border"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.div
                className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white mb-5 ${c.glow}`}
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {c.icon}
              </motion.div>
              <h3 className="font-display text-xl font-bold mb-2">{c.title}</h3>
              <p className="text-muted-foreground text-sm">{c.subtitle}</p>
            </motion.a>
          ))}
        </div>

        {/* Email callout */}
        <motion.div
          className="container relative z-10 mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 glass-strong rounded-full px-6 py-3 text-muted-foreground gradient-border">
            <Mail size={18} className="text-primary" />
            <span className="font-medium">hello@skillawake.in</span>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-10 px-4 bg-foreground/[0.03]">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Skill Awake" className="h-8 w-auto" />
            <p>© 2026 All rights reserved.</p>
          </div>
          <div className="flex items-center gap-6">
            <a href="/" className="hover:text-foreground transition-colors">Home</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <span className="text-primary/80 font-medium">hello@skillawake.in</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default About;
