import { motion } from "framer-motion";

const pillars = [
  {
    title: "Promptability Discipline",
    subtitle: "Every Problem Scores ≥7.0/10",
    content: [
      "No custom ML models. No data science team. No GPU infrastructure.",
      "Standard LLM APIs combined with existing operational data produce deployable solutions. 200+ candidate problems were evaluated. Only 50 met the threshold.",
    ],
    footnote: "If it requires ML engineering, it is excluded from the framework.",
  },
  {
    title: "Conservative Financial Modeling",
    subtitle: "Lower Quartile, Not Median",
    content: [
      "All ROI projections use 25th percentile results from documented case studies, not median estimates.",
    ],
    codeBlock: {
      label: "Example: Problem 1.1 ROI",
      lines: ["5 case studies: 28%, 35%, 38%, 43%, 50%"],
      highlight: "Conservative target: 35%",
    },
    footnote: "Every number carries an ASMP-ID citation. Independently auditable.",
  },
  {
    title: "Documented Failure Mode Doctrine",
    subtitle: "150 Failure Modes Catalogued",
    content: [
      "Each failure mode is systematically documented with a consistent diagnostic structure:",
    ],
    diagnostics: [
      { label: "Symptom:", value: "Observable indicator" },
      { label: "Root Cause:", value: "Structural origin" },
      { label: "Diagnostics:", value: "3–5 confirmation questions" },
      { label: "Recovery:", value: "24hr → 2 weeks → Prevention" },
    ],
  },
];

const frictionRows = [
  {
    stated: 'IT: "Security concerns"',
    reality: "Previous AI project failed. Team absorbed blame. Risk aversion now institutional.",
  },
  {
    stated: 'Finance: "No budget"',
    reality: "Burned by $2.4M ERP upgrade. Any technology spend triggers institutional trauma response.",
  },
];

const DifferentiatorsSection = () => {
  return (
    <section className="section-spacing bg-muted/40">
      <div className="content-container">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-lg text-center text-foreground mb-14"
        >
          Why This Architecture Exists
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-[1200px] mx-auto">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card p-6 sm:p-8 shadow-sm border border-border flex flex-col"
            >
              <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-foreground mb-1">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-primary font-medium mb-4">{pillar.subtitle}</p>
              <div className="text-sm text-muted-foreground leading-relaxed space-y-3 flex-1">
                {pillar.content.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
                {pillar.codeBlock && (
                  <div className="bg-muted p-3 sm:p-4 rounded text-xs font-mono">
                    <p className="mb-1">{pillar.codeBlock.label}</p>
                    {pillar.codeBlock.lines.map((l, j) => (
                      <p key={j}>{l}</p>
                    ))}
                    <p className="text-primary font-semibold mt-1">{pillar.codeBlock.highlight}</p>
                  </div>
                )}
                {pillar.diagnostics && (
                  <div className="text-xs space-y-1.5">
                    {pillar.diagnostics.map((d) => (
                      <p key={d.label}>
                        <span className="font-semibold text-foreground">{d.label}</span> {d.value}
                      </p>
                    ))}
                  </div>
                )}
                {pillar.footnote && (
                  <p className="text-xs text-muted-foreground/80 pt-1">{pillar.footnote}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Organizational Friction Reality */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 max-w-[1200px] mx-auto"
        >
          <div className="bg-card p-6 sm:p-8 shadow-sm border border-border">
            <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-foreground mb-2">
              Organizational Friction Reality
            </h3>
            <p className="text-sm text-muted-foreground mb-6 italic">
              Executive decisions rarely fail due to logic. They fail due to organizational dynamics.
            </p>

            {/* Mobile: stacked layout */}
            <div className="sm:hidden space-y-4">
              {frictionRows.map((row, i) => (
                <div key={i} className="border border-border rounded p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Stated Reason</p>
                  <p className="font-semibold text-foreground text-sm">{row.stated}</p>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mt-3">Structural Reality</p>
                  <p className="text-muted-foreground text-sm">{row.reality}</p>
                </div>
              ))}
            </div>
            {/* Desktop: table layout */}
            <div className="hidden sm:block">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr>
                    <th className="bg-muted p-3 sm:p-4 text-left text-xs font-bold uppercase tracking-wider text-foreground border-b border-border w-1/2">
                      Stated Reason
                    </th>
                    <th className="bg-muted p-3 sm:p-4 text-left text-xs font-bold uppercase tracking-wider text-foreground border-b border-border w-1/2">
                      Structural Reality
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {frictionRows.map((row, i) => (
                    <tr key={i} className="border-b border-border last:border-0">
                      <td className="p-3 sm:p-4 font-semibold text-foreground align-top">
                        {row.stated}
                      </td>
                      <td className="p-3 sm:p-4 text-muted-foreground align-top">
                        {row.reality}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DifferentiatorsSection;
