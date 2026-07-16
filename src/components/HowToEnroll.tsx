import { motion } from "framer-motion";
import { MousePointerClick, FileText, MessageCircle, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    title: "Click Register",
    desc: "Click any 'Register' button to open the enrollment form for your chosen course.",
    color: "from-sky-400 to-blue-600",
    glow: "hsl(210 90% 60%)",
    number: "01",
  },
  {
    icon: FileText,
    title: "Fill & Submit",
    desc: "Fill in your details and submit your enrollment application securely on our website.",
    color: "from-violet-500 to-purple-700",
    glow: "hsl(258 90% 66%)",
    number: "02",
  },
  {
    icon: MessageCircle,
    title: "We'll Contact You",
    desc: "Our team will verify your details and contact you shortly for payment and batch info.",
    color: "from-emerald-400 to-green-600",
    glow: "hsl(152 70% 50%)",
    number: "03",
  },
];

const HowToEnroll = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "hsl(240 25% 95%)" }} />
      <div className="absolute inset-0 dot-pattern opacity-[0.07]" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-[100px]"
        style={{ background: "hsl(258 85% 60% / 0.06)" }} />

      <div className="container max-w-5xl relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label mb-5 mx-auto">
            <MousePointerClick size={12} />
            GET STARTED
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            How to <span className="gradient-text">Enroll</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            3 simple steps to start your learning journey.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[3.5rem] left-[16.67%] right-[16.67%] h-0.5">
            <div className="w-full h-full relative overflow-hidden rounded-full bg-white/[0.05]">
              <motion.div
                className="absolute inset-0 h-full gradient-primary-bg rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                style={{ transformOrigin: "left" }}
              />
            </div>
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
                {/* Step icon */}
                <div className="relative inline-block mb-8">
                  <motion.div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto shadow-xl relative`}
                    style={{ boxShadow: `0 8px 30px -8px ${s.glow}50` }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <s.icon size={32} className="text-white" />
                  </motion.div>
                  {/* Step number badge */}
                  <span
                    className="absolute -top-3 -right-3 w-9 h-9 rounded-full flex items-center justify-center text-xs font-black border-2 border-background shadow-lg gradient-primary-bg text-white"
                  >
                    {s.number}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                  {s.desc}
                </p>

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
