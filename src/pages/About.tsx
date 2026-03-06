import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Linkedin, MessageCircle, Instagram, Mail, MapPin, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import RocketCursor from "@/components/RocketCursor";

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

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <RocketCursor />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center justify-center gradient-hero-bg overflow-hidden pt-16">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
        </div>
        <div className="container relative z-10 text-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-8">
              <Sparkles size={16} className="text-primary" />
              <span className="font-display tracking-widest font-semibold gradient-text">ABOUT US</span>
            </div>
          </motion.div>
          <motion.h1
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-4xl mx-auto"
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
      </section>

      {/* Our Story */}
      <section className="py-24 px-4">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="relative rounded-2xl overflow-hidden aspect-[4/3] glass"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="absolute inset-0 gradient-primary-bg opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-3">
                <div className="w-20 h-20 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles size={32} className="text-primary" />
                </div>
                <p className="text-muted-foreground font-display font-semibold">Team Collaboration</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Story</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Skill Awake was born out of a simple realization: college curriculum alone isn't enough to crack modern tech interviews.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              We built the exact platform we wished we had in our 1st year. Today, as a{" "}
              <span className="font-semibold text-foreground">
                Govt. of India Registered Micro Enterprise (UDYAM-TN-03-0313682)
              </span>
              , we mentor students in Fullstack, ML, Python, and ERPNext.
            </p>
            <Button variant="hero" size="lg" asChild>
              <a href="/#courses">
                Explore Bootcamps <ArrowRight size={18} />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Mentors */}
      <section className="py-24 px-4 gradient-hero-bg">
        <div className="container text-center mb-16">
          <motion.h2
            className="font-display text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Meet Your <span className="gradient-text">Mentors</span>
          </motion.h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Six passionate engineers who are building the future of tech education.
          </p>
        </div>

        <div className="container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {mentors.map((m, i) => (
            <motion.div
              key={m.name}
              className="glass rounded-2xl p-8 text-center group hover:scale-[1.03] transition-transform duration-300"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="w-24 h-24 mx-auto rounded-full gradient-primary-bg mb-5 flex items-center justify-center text-primary-foreground font-display text-2xl font-bold shadow-lg">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <h3 className="font-display text-xl font-bold mb-1">{m.name}</h3>
              <p className="text-muted-foreground text-sm mb-4">{m.role}</p>
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-4">
        <div className="container text-center mb-16">
          <motion.h2
            className="font-display text-3xl md:text-4xl font-bold mb-4"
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

        <div className="container grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactCards.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-8 text-center group hover:scale-[1.04] transition-all duration-300 block"
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
            >
              <div
                className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white mb-5 ${c.glow} group-hover:scale-110 transition-transform duration-300`}
              >
                {c.icon}
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{c.title}</h3>
              <p className="text-muted-foreground text-sm">{c.subtitle}</p>
            </motion.a>
          ))}
        </div>

        {/* Email callout */}
        <motion.div
          className="container mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-3 text-muted-foreground">
            <Mail size={18} className="text-primary" />
            <span className="font-medium">hello@skillawake.in</span>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/30 py-10 px-4">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © 2026{" "}
            <span className="font-display font-semibold gradient-text">Skill Awake</span>. All rights reserved.
          </p>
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
