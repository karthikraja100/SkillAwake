import { motion } from "framer-motion";
import { MousePointerClick, FileText, MessageCircle, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    title: "Click Register",
    desc: "Click any 'Register' button to open the enrollment form for your chosen course.",
  },
  {
    icon: FileText,
    title: "Fill & Submit",
    desc: "Fill in your details and submit your enrollment application securely on our website.",
  },
  {
    icon: MessageCircle,
    title: "We'll Contact You",
    desc: "Our team will verify your details and contact you shortly for further steps and payment.",
  },
];

const HowToEnroll = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient" />
      <div className="container max-w-5xl relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            How to <span className="gradient-text">Enroll</span>
          </h2>
          <p className="text-muted-foreground text-lg">3 simple steps to start your learning journey.</p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[3.5rem] left-[16.67%] right-[16.67%] h-0.5">
            <div className="w-full h-full bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                className="relative text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="relative inline-block mb-8">
                  <motion.div
                    className="w-20 h-20 rounded-2xl glass-strong flex items-center justify-center mx-auto gradient-border relative"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <s.icon size={32} className="text-primary" />
                  </motion.div>
                  <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full gradient-primary-bg text-primary-foreground text-sm font-bold flex items-center justify-center shadow-lg">
                    {i + 1}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{s.desc}</p>

                {i < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-6">
                    <ArrowRight size={20} className="text-primary/40 rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToEnroll;
