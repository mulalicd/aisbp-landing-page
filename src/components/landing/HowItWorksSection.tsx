import { motion } from "framer-motion";
import { BookOpen, Play, Database, CheckCircle, Timer, Brain } from "lucide-react";

const steps = [
  {
    icons: [BookOpen, Play],
    step: "Phase 1",
    title: "Study & Execute",
    description:
      "Open the Operational Intelligence System. Navigate to your indexed problem. Review the framework. Execute structured prompts against documented scenarios.",
  },
  {
    icons: [Database, CheckCircle],
    step: "Phase 2",
    title: "Test With Operational Data",
    description:
      "Apply the framework to your own data. Observe AI extraction, comparison, and diagnostic flagging in real time. Iterate prompt logic. Identify edge cases.",
  },
  {
    icons: [Timer, Brain],
    step: "Phase 3",
    title: "Simulate Under Pressure",
    description:
      "Enter The Leadership Matrix™. Face multi-vector scenarios with time constraints, stakeholder friction, and capital limitations. Observe consequences. Build decision intuition.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="section-spacing bg-background">
      <div className="content-container">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-14"
        >
          <h2 className="heading-lg text-foreground mb-3">
            One Integrated System
          </h2>
          <p className="text-muted-foreground body-lg max-w-[600px] mx-auto">
            Three components. One operational architecture.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12 relative max-w-[1100px] mx-auto">
          <div className="hidden md:block absolute top-10 left-[22%] right-[22%] h-px bg-border" />

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="text-center relative"
            >
              <div className="flex justify-center gap-2 mb-4">
                {step.icons.map((Icon, idx) => (
                  <div key={idx} className="w-10 h-10 rounded-full bg-primary/8 flex items-center justify-center relative z-10 bg-background">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-primary font-bold mb-2">{step.step}</p>
              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 uppercase tracking-wide">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[320px] mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-14 text-base sm:text-lg font-semibold text-foreground tracking-wide"
        >
          Knowledge → Confidence → Execution
        </motion.p>
      </div>
    </section>
  );
};

export default HowItWorksSection;
