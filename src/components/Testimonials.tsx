import { motion } from "framer-motion";
import { Star, Quote, MessageCircle } from "lucide-react";

const testimonials = [
  {
    name: "Dhavamani H",
    role: "Student",
    course: "Core Python Mastery",
    text: "Thank you so much brother for teaching me. I got a lot of information on few topics, and I feel that I can improve my thoughts. Brother, you are the best motivator to me. Thanks for everything brother.",
    rating: 5,
    avatar: "DH",
    color: "from-sky-400 to-blue-600",
    via: "via WhatsApp",
  },
  {
    name: "Monisha",
    role: "Student",
    course: "Web Design Fundamentals",
    text: "Thanks so much for teaching me, not just the course, but also through your calm and polite way of explaining — I really value it, and it helps me to learn better and feel more confident.",
    rating: 5,
    avatar: "M",
    color: "from-pink-400 to-rose-600",
    via: "via WhatsApp",
  },
  {
    name: "Rahul",
    role: "Student",
    course: "Core Bootcamp",
    text: "This learning experience has been useful and has helped me grow both personally. I am motivated to continue learning and improving in the future. I would really appreciate more real-time examples and interactive sessions — overall it's been a great journey.",
    rating: 5,
    avatar: "R",
    color: "from-emerald-400 to-green-600",
    via: "via WhatsApp",
  },
  {
    name: "Maria Hebha",
    role: "Student",
    course: "Advanced Bootcamp",
    text: "You explained each topic in the best way possible and supported us with patience and gave the best clarity. Thanks for making us actually do the work instead of just theory.",
    rating: 5,
    avatar: "MH",
    color: "from-violet-500 to-purple-700",
    via: "via WhatsApp",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Light section background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, hsl(220 25% 97%) 0%, hsl(240 25% 95%) 50%, hsl(220 25% 97%) 100%)",
        }}
      />
      <div className="absolute inset-0 dot-pattern opacity-[0.06]" />

      <div className="container relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-label mb-5 mx-auto">
            <Star size={12} />
            STUDENT STORIES
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Loved by <span className="gradient-text">Students</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Real feedback from our WhatsApp community — straight from the students themselves.
          </p>
        </motion.div>

        {/* Cards grid — 2 col on md, 4 on lg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="group rounded-2xl p-6 card-premium gradient-border relative overflow-hidden flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Decorative quote */}
              <div className="absolute top-4 right-4 opacity-[0.07] group-hover:opacity-[0.12] transition-opacity">
                <Quote size={44} className="text-primary" />
              </div>

              {/* WhatsApp badge */}
              <div className="flex items-center gap-1.5 mb-4">
                <div className="w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}>
                  <MessageCircle size={11} className="text-white" />
                </div>
                <span className="text-[10px] text-muted-foreground font-medium">{t.via}</span>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    size={13}
                    className="fill-current"
                    style={{ color: "hsl(45 96% 45%)" }}
                  />
                ))}
              </div>

              {/* Quote text */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-grow">
                "{t.text}"
              </p>

              {/* Course pill */}
              <div className="mb-4">
                <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-primary/8 text-primary border border-primary/15">
                  {t.course}
                </span>
              </div>

              {/* Avatar + Name */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div
                  className={`w-9 h-9 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-[11px] text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall rating strip */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <div className="inline-flex items-center gap-3 glass-strong rounded-full px-6 py-3 border border-border shadow-sm">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  size={14}
                  className="fill-current"
                  style={{ color: "hsl(45 96% 45%)" }}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">4.9 / 5.0</span>
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-muted-foreground text-sm">500+ students</span>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}>
                <MessageCircle size={9} className="text-white" />
              </div>
              <span className="text-[11px] text-muted-foreground">WhatsApp verified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
