import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, Linkedin, MessageCircle, Instagram, Mail,
  Sparkles, CheckCircle2, Users, Code, Award,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import RocketCursor from "@/components/RocketCursor";
import Footer from "@/components/Footer";
import logo from "@/assets/skill-awake-logo.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1 },
  }),
};

const contactCards = [
  {
    icon: <MessageCircle size={30} />,
    gradient: "from-emerald-400 to-green-600",
    glow: "hsl(152 70% 50% / 0.35)",
    title: "WhatsApp Community",
    subtitle: "Join the discussion and get instant support.",
    href: "https://chat.whatsapp.com/EGfV41jv8ZIFxFVsj7S49e",
  },
  {
    icon: <Linkedin size={30} />,
    gradient: "from-sky-400 to-blue-600",
    glow: "hsl(210 90% 60% / 0.35)",
    title: "LinkedIn",
    subtitle: "Professional updates and industry insights.",
    href: "https://www.linkedin.com/company/skill-awake/",
  },
  {
    icon: <Instagram size={30} />,
    gradient: "from-pink-500 via-red-500 to-yellow-500",
    glow: "hsl(330 70% 50% / 0.35)",
    title: "Instagram",
    subtitle: "Behind-the-scenes and workshop highlights.",
    href: "https://www.instagram.com/skillawake?igsh=MW93eWJqdW1xY3J0ZQ==",
  },
];

const storyHighlights = [
  "100% hands-on, project-based learning",
  "Govt. of India Registered (UDYAM-TN-03-0313682)",
  "Mentoring in Fullstack, ML, Python & ERPNext",
  "Built by students, for students",
];

const values = [
  {
    icon: Code,
    title: "Practical First",
    desc: "Every concept is taught through real code. Theory supports practice, not the other way around.",
    color: "from-sky-400 to-blue-600",
  },
  {
    icon: Users,
    title: "Community Driven",
    desc: "500+ students, a thriving WhatsApp community, and mentors who genuinely care.",
    color: "from-violet-500 to-purple-700",
  },
  {
    icon: Award,
    title: "Recognized Credentials",
    desc: "MSME-registered certificates that add real weight to your resume and LinkedIn.",
    color: "from-emerald-400 to-green-600",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <RocketCursor />
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pt-16 mesh-gradient noise">
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]"
            animate={{ x: [0, 50, 0], y: [0, -40, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-1/4 -right-40 w-[600px] h-[600px] rounded-full blur-[120px]"
            style={{ background: "hsl(275 80% 60% / 0.08)" }}
            animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="absolute inset-0 dot-pattern opacity-20" />
        </div>

        <div className="container relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-strong gradient-border mb-8">
              <Sparkles size={15} className="text-primary" />
              <span className="font-semibold text-xs tracking-[0.2em] gradient-text">ABOUT US</span>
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
            We are a dedicated team helping students master real-world tech skills
            through 100% hands-on bootcamps.
          </motion.p>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-20" />
      </section>

      {/* Our Story */}
      <section className="py-24 px-4 relative">
        <div className="absolute inset-0 dot-pattern opacity-[0.07]" />
        <div className="container grid md:grid-cols-2 gap-16 items-center relative z-10">
          {/* Logo visual */}
          <motion.div
            className="relative flex items-center justify-center aspect-[4/3]"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              className="absolute w-[70%] h-[70%] rounded-full blur-[120px]"
              style={{ background: "hsl(258 90% 66% / 0.2)" }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.img
              src={logo}
              alt="Skill Awake"
              className="relative z-10 w-full max-w-[80%] h-auto drop-shadow-2xl"
              animate={{ y: [-16, 16, -16], rotate: [-2, 2, -2] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>

          {/* Story text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label mb-5">
              <Sparkles size={12} />
              OUR JOURNEY
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Story</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Skill Awake was born out of a simple realization: college curriculum alone isn't
              enough to crack modern tech interviews.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-8">
              We built the exact platform we wished we had in our 1st year — practical,
              affordable, and results-driven.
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

      {/* Our Values */}
      <section className="py-20 px-4 relative" style={{ background: "hsl(240 25% 95%)" }}>
        <div className="absolute inset-0 dot-pattern opacity-[0.07]" />
        <div className="container relative z-10">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-label mb-5 mx-auto">
              <Award size={12} />
              WHAT WE STAND FOR
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Our <span className="gradient-text">Values</span>
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="rounded-2xl p-8 card-premium gradient-border text-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <v.icon size={26} className="text-white" />
                </div>
                <h3 className="font-display font-bold text-lg mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Community & Contact */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 dot-pattern opacity-[0.07]" />

        <div className="container relative z-10">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="section-label mb-5 mx-auto">
              COMMUNITY
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Join Our <span className="gradient-text">Community</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Connect with us on social media, join the discussion, and never miss an update!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactCards.map((c, i) => (
              <motion.a
                key={c.title}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-premium rounded-2xl p-8 text-center group gradient-border block"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <motion.div
                  className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white mb-5`}
                  style={{ boxShadow: `0 8px 30px -8px ${c.glow}` }}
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
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <a
              href="mailto:skillawaketech@gmail.com"
              className="inline-flex items-center gap-2.5 glass-strong rounded-full px-7 py-3.5 text-muted-foreground hover:text-primary transition-colors gradient-border"
            >
              <Mail size={18} className="text-primary" />
              <span className="font-medium">skillawaketech@gmail.com</span>
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
