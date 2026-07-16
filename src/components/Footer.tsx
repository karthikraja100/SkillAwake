import { motion } from "framer-motion";
import { ArrowRight, Mail, MessageCircle, Linkedin, Instagram, BookOpen, Home, Info, FileText, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import logo from "@/assets/skill-awake-logo.png";

const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/", icon: Home },
    { label: "About Us", href: "/about", icon: Info },
    { label: "Enroll Now", href: "/enroll", icon: ArrowRight },
    { label: "Verify Certificate", href: "/#footer", icon: FileText },
  ],
  courses: [
    { label: "Web Design Fundamentals", href: "/enroll?course=Web+Design+Fundamentals" },
    { label: "Core Python Mastery", href: "/enroll?course=Core+Python+Mastery" },
    { label: "Full Stack (MERN)", href: "/enroll?course=Full+Stack+Web+Dev+(MERN)" },
    { label: "Data Analytics & PowerBI", href: "/enroll?course=Data+Analytics+%26+PowerBI" },
    { label: "Advanced Python & ML", href: "/enroll?course=Advanced+Python+%26+ML" },
  ],
  legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
};

const socials = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://chat.whatsapp.com/EGfV41jv8ZIFxFVsj7S49e",
    color: "from-emerald-400 to-green-600",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/skill-awake/",
    color: "from-sky-400 to-blue-600",
  },
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/skillawake?igsh=MW93eWJqdW1xY3J0ZQ==",
    color: "from-pink-500 via-red-500 to-yellow-500",
  },
];

const Footer = () => {
  return (
    <footer id="footer" className="relative overflow-hidden">
      {/* CTA Strip */}
      <div className="relative py-20 px-4 overflow-hidden" style={{
        background: "linear-gradient(135deg, hsl(258 90% 18%), hsl(275 80% 14%), hsl(258 90% 18%))",
      }}>
        <div className="absolute inset-0 dot-pattern opacity-[0.07]" />
        {/* Glow orbs */}
        <div className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full blur-[120px]"
          style={{ background: "hsl(258 90% 66% / 0.2)", transform: "translate(-50%, -50%)" }} />
        <div className="absolute top-1/2 right-1/4 w-72 h-72 rounded-full blur-[120px]"
          style={{ background: "hsl(275 80% 60% / 0.2)", transform: "translate(50%, -50%)" }} />

        <motion.div
          className="container text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label mb-6 mx-auto" style={{ background: "hsl(258 90% 66% / 0.15)", color: "hsl(var(--primary))", borderColor: "hsl(258 90% 66% / 0.3)" }}>
            🚀 START TODAY
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-5 max-w-2xl mx-auto">
            Ready to Level Up{" "}
            <span className="gradient-text">Your Skills?</span>
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-lg mx-auto">
            Join 500+ students who are building real-world projects and launching their tech careers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="xl"
              className="bg-white text-gray-900 hover:bg-white/90 font-bold shadow-2xl hover:scale-105 transition-transform"
              asChild
            >
              <Link to="/enroll">
                Enroll Now — It's Easy <ArrowRight size={20} />
              </Link>
            </Button>
            <div className="flex items-center gap-2 text-white/50 text-sm">
              <Mail size={14} />
              skillawaketech@gmail.com
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer Content */}
      <div className="border-t px-4 py-16" style={{
        borderColor: "hsl(220 15% 88%)",
        background: "hsl(220 20% 97%)",
      }}>
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand column */}
            <div className="lg:col-span-1">
              <div className="mb-5">
                <img src={logo} alt="Skill Awake" className="h-12 w-auto drop-shadow-lg" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Bridging the gap between college curriculum and industry expectations. 100% hands-on bootcamps for the next generation of tech talent.
              </p>
              {/* Social icons */}
              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                    style={{
                      background: "hsl(220 18% 92%)",
                      border: "1px solid hsl(220 15% 85%)",
                    }}>
                    <s.icon size={16} className="text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-bold text-sm text-foreground mb-5 tracking-wide">Quick Links</h4>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Courses */}
            <div>
              <h4 className="font-display font-bold text-sm text-foreground mb-5 tracking-wide flex items-center gap-2">
                <BookOpen size={14} className="text-primary" />
                Bootcamps
              </h4>
              <ul className="space-y-3">
                {footerLinks.courses.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-bold text-sm text-foreground mb-5 tracking-wide">Get in Touch</h4>
              <div className="space-y-4">
                <a
                  href="mailto:skillawaketech@gmail.com"
                  className="flex items-start gap-3 text-sm text-muted-foreground hover:text-primary transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg gradient-primary-bg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    <Mail size={13} className="text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground/70 text-xs mb-0.5">Email Us</div>
                    skillawaketech@gmail.com
                  </div>
                </a>
                <a
                  href="https://chat.whatsapp.com/EGfV41jv8ZIFxFVsj7S49e"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-muted-foreground hover:text-emerald-400 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                    style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}>
                    <MessageCircle size={13} className="text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground/70 text-xs mb-0.5">WhatsApp</div>
                    Join our community
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground"
            style={{ borderColor: "hsl(220 15% 88%)" }}>
            <p>© 2026 Skill Awake. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((l) => (
                <Link
                  key={l.label}
                  to={l.href}
                  className="hover:text-foreground transition-colors text-xs"
                >
                  {l.label}
                </Link>
              ))}
              <span className="text-primary/70 font-medium text-xs flex items-center gap-1">
                <Shield size={11} /> MSME Registered
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
