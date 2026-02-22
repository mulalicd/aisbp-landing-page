import { motion } from "framer-motion";

const ProblemSection = () => {
  return (
    <section id="problem-section" className="section-spacing-lg bg-background">
      <div className="narrow-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-md uppercase tracking-wide text-muted-foreground mb-8">
            What This Is Not
          </h2>
          <p className="body-lg text-foreground mb-2">
            This is not another AI transformation guide.
          </p>
          <p className="body-lg text-muted-foreground mb-12">
            No "paradigm shifts." No "strategic imperatives." No case studies of companies that "got it right."
          </p>

          <div className="w-16 h-px bg-primary mb-12" />

          <h2 className="heading-md uppercase tracking-wide text-foreground mb-8">
            What This Is
          </h2>
          <div className="space-y-1 body-lg text-foreground mb-8">
            <p>50 specific business problems.</p>
            <p>50 executable prompts.</p>
            <p>150 documented failure modes with recovery playbooks.</p>
            <p>Conservative ROI calculations your CFO can verify.</p>
          </div>
          <p className="body-lg text-foreground font-semibold">
            Structured for execution, not inspiration.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
