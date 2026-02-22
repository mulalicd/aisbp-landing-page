import { motion } from "framer-motion";
import authorHeadshot from "@/assets/author-headshot.jpg";

const AuthorSection = () => {
  return (
    <section className="section-spacing bg-background">
      <div className="content-container">
        <div className="max-w-[920px] mx-auto flex flex-col md:flex-row gap-8 md:gap-14 items-center md:items-start">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-shrink-0"
          >
            <img
              src={authorHeadshot}
              alt="Davor Mulalić"
              className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 object-cover rounded-lg shadow-sm"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h2 className="heading-lg text-foreground mb-2">Davor Mulalić</h2>
            <p className="text-xs sm:text-sm uppercase tracking-[0.15em] text-primary font-semibold mb-5">
              AI Business Strategist — Operational Systems
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mb-5 leading-relaxed max-w-[520px]">
              Works at the intersection of AI reasoning models and mid-market operational architecture. Focused on structural decision design, failure mapping, and executive pressure modeling.
            </p>
            <div className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
              <p>• 47 pilot implementations</p>
              <p>• 18 months of failure mode tracking</p>
              <p>• $12M+ in verified ROI across 23 companies</p>
              <p>• 150+ documented edge cases</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AuthorSection;
