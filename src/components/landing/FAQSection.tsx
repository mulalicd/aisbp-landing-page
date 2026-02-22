import { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

interface FAQ {
  q: string;
  a: string | ReactNode;
}

const faqs: FAQ[] = [
  {
    q: "What is the AISBP Framework™?",
    a: "An integrated operational intelligence architecture comprising a strategic field manual, interactive decision system, and executive simulation environment. It documents 50 real business problems across 10 industries with 150 failure modes and conservative ROI models.",
  },
  {
    q: "Do I need a data science team?",
    a: "No. Every problem scores ≥7.0 on the Promptability Index. If it requires ML engineering, it is excluded from the framework.",
  },
  {
    q: "What if my industry isn't covered?",
    a: "The framework covers 10 industries with 5 problems each. Cross-industry patterns apply. Freight invoice audit logic extends to legal billing review. Retention signaling applies to both customers and employees.",
  },
  {
    q: "Can I verify the ROI calculations?",
    a: "Yes. Every number carries an ASMP-ID citation linking to source research. All projections are independently auditable.",
  },
  {
    q: "How do I access the system?",
    a: (
      <div className="space-y-3">
        <p className="font-medium text-foreground">The Book — Available on:</p>
        <ul className="list-disc list-inside space-y-1 ml-2">
          <li>Amazon (Kindle & Paperback)</li>
          <li>Kobo</li>
          <li>Draft2Digital (distributed to multiple retailers)</li>
        </ul>
        <p className="font-medium text-foreground mt-3">Operational Intelligence System & The Leadership Matrix™:</p>
        <p>
          Contact{" "}
          <a href="mailto:mulalic.davor@outlook.com" className="text-primary hover:underline font-semibold">
            mulalic.davor@outlook.com
          </a>{" "}
          for professional access.
        </p>
      </div>
    ),
  },
  {
    q: "What is the refund policy?",
    a: "Full refund within 30 days if you can demonstrate you engaged with the framework, tested the prompts, and found no operational value.",
  },
];

const FAQSection = () => {
  return (
    <section className="section-spacing bg-background">
      <div className="narrow-container">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-lg text-center text-foreground mb-10"
        >
          FAQ
        </motion.h2>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="border-border">
              <AccordionTrigger className="text-left text-xs sm:text-sm font-semibold text-foreground hover:text-primary hover:no-underline py-4 sm:py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-muted-foreground leading-relaxed pb-4 sm:pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
