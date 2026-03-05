import { motion } from "framer-motion";
import { MousePointerClick, FileText, MessageCircle } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    title: "Click Register",
    desc: "Click any 'Register' button to open our official Google Form.",
  },
  {
    icon: FileText,
    title: "Fill & Pay",
    desc: "Fill in your details and scan the secure Skill Awake UPI QR Code inside the form.",
  },
  {
    icon: MessageCircle,
    title: "Get Access",
    desc: "Upload your payment screenshot and get instant access to the batch WhatsApp group!",
  },
];

const HowToEnroll = () => {
  return (
    <section className="py-20 px-4">
      <div className="container max-w-4xl">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            How to <span className="gradient-text">Enroll</span>
          </h2>
          <p className="text-muted-foreground">3 simple steps to start your learning journey.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <div className="relative inline-block mb-6">
                <div className="w-16 h-16 rounded-2xl gradient-primary-bg flex items-center justify-center mx-auto">
                  <s.icon size={28} className="text-primary-foreground" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowToEnroll;
