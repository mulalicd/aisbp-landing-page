import { motion } from "framer-motion";

const SampleProblemSection = () => {
  return (
    <section className="section-spacing bg-muted/40">
      <div className="content-container">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-lg text-center text-foreground mb-3"
        >
          Illustrative Problem Architecture
        </motion.h2>
        <p className="text-center text-muted-foreground mb-12 text-sm sm:text-base max-w-[600px] mx-auto">
          This example illustrates the structural logic applied throughout the system.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border p-5 sm:p-8 md:p-10 max-w-[920px] mx-auto font-mono text-sm leading-relaxed"
        >
          <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 font-sans uppercase tracking-wide">
            Problem 1.1: Freight Invoice Audit Automation
          </h3>
          <div className="w-12 h-px bg-primary mb-6" />

          <div className="space-y-6 text-foreground">
            <div>
              <p className="font-bold text-primary text-[10px] sm:text-xs uppercase tracking-wider mb-2">The Operational Reality</p>
              <p className="text-muted-foreground text-xs sm:text-sm">
                Your freight spend is $340,000/month. Industry benchmark: 2.8% invoice error rate. That's $9,520/month leaking through incorrect fuel surcharges, detention fees you didn't authorize, and accessorial charges your contract doesn't include.
              </p>
              <p className="text-muted-foreground mt-2 text-xs sm:text-sm">Current audit process: Manual spot-checking 3% of invoices when resources permit. Recovery rate: 8–12% of actual errors.</p>
            </div>

            <div>
              <p className="font-bold text-primary text-[10px] sm:text-xs uppercase tracking-wider mb-2">The AI Solution</p>
              <p className="text-muted-foreground text-xs sm:text-sm">LLM extracts contract clauses from PDFs, compares to invoice line items, flags discrepancies.</p>
              <p className="mt-2 text-xs sm:text-sm"><span className="font-semibold">Promptability Score: 9.5/10</span></p>
            </div>

            <div>
              <p className="font-bold text-primary text-[10px] sm:text-xs uppercase tracking-wider mb-2">Conservative ROI (Lower Quartile)</p>
              <div className="bg-muted p-3 sm:p-4 rounded text-[10px] sm:text-xs space-y-0.5 sm:space-y-1">
                <p>Monthly freight spend: $340,000</p>
                <p>Error rate: 2.8%</p>
                <p>Recovery rate: 35% (lower quartile from 5 case studies)</p>
                <p>Monthly recovery: $3,332</p>
                <p className="font-bold text-foreground">Annual impact: $39,984</p>
                <p>Labor cost: 8h/month @ $65/h = $520/month</p>
                <p className="font-bold text-primary">Net annual benefit: $33,744</p>
              </div>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-2">Break-even threshold: Even at 8.6% recovery rate, ROI is positive.</p>
            </div>

            <div>
              <p className="font-bold text-primary text-[10px] sm:text-xs uppercase tracking-wider mb-2">Documented Failure Modes</p>
              <ul className="text-muted-foreground text-[10px] sm:text-xs space-y-1">
                <li>• CSV Format Hallucination (FM #47)</li>
                <li>• Contract Clause Ambiguity (FM #12)</li>
                <li>• Carrier Relationship Friction (FM #23)</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border text-[10px] sm:text-xs text-muted-foreground">
            Full framework, prompts, and recovery playbooks available within the AISBP Operational Intelligence System.
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SampleProblemSection;
