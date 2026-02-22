import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EarlyAccessSection = () => {
  return (
    <section id="access-options" className="section-spacing bg-accent">
      <div className="content-container">
        <div className="max-w-[900px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-lg text-foreground mb-3">Access Options</h2>
            <p className="text-muted-foreground mb-12 text-sm sm:text-base body-lg max-w-[600px] mx-auto">
              Professional access is available for individual executives and corporate leadership teams.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-10">
              {/* Individual Access */}
              <div className="bg-card border border-border p-6 sm:p-8 text-left flex flex-col">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wide text-foreground mb-3">
                  Individual Professional Access
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-5 leading-relaxed flex-1">
                  Complete access to the AISBP Framework™ including the strategic field manual, operational intelligence system, and implementation toolkit.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                    AI Solved Business Problems (PDF)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                    AISBP Operational Intelligence System
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                    Implementation Toolkit
                  </li>
                </ul>
                <a
                  href="mailto:mulalic.davor@outlook.com?subject=Individual Professional Access — AISBP Framework"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline mt-auto"
                >
                  Request Access <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Executive Simulation */}
              <div className="bg-card border border-border p-6 sm:p-8 text-left flex flex-col">
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wide text-foreground mb-2">
                  Executive Simulation Access
                </h3>
                <p className="text-[10px] sm:text-xs uppercase tracking-wider text-primary font-semibold mb-3">
                  Application Required
                </p>
                <p className="text-xs sm:text-sm text-muted-foreground mb-5 leading-relaxed flex-1">
                  Full system access including The Leadership Matrix™ crisis simulation environment. Designed for senior operational leaders and corporate teams.
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                    Everything in Individual Access
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                    The Leadership Matrix™ Simulation
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0">—</span>
                    Implementation Review Session
                  </li>
                </ul>
                <a
                  href="mailto:mulalic.davor@outlook.com?subject=Executive Simulation Access — AISBP Framework"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-primary hover:underline mt-auto"
                >
                  Apply for Access <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <p className="text-[10px] sm:text-xs text-muted-foreground">
              For corporate licensing or advisory engagements, contact{" "}
              <a href="mailto:mulalic.davor@outlook.com" className="text-primary hover:underline">
                mulalic.davor@outlook.com
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EarlyAccessSection;
