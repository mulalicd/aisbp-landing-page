import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HeroSection = () => {
  const scrollToContent = () => {
    document.getElementById("problem-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAccess = () => {
    document.getElementById("access-options")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex">
      {/* Red vertical bar */}
      <div className="hidden md:block w-[4%] min-w-[32px] max-w-[48px] bg-primary flex-shrink-0" />

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-10 md:px-16 py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-[820px]"
        >
          <h1 className="heading-xl text-foreground mb-5">
            AISBP Framework™
          </h1>

          <p className="text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] text-muted-foreground font-light mb-8 max-w-[640px] mx-auto leading-relaxed">
            An Operational Intelligence Architecture for Mid-Market Leadership Under Systemic Pressure
          </p>

          <div className="w-16 h-px bg-border mx-auto mb-8" />

          <p className="body-lg text-foreground max-w-[600px] mx-auto mb-12 space-y-1">
            <span className="block">50 Real Business Problems.</span>
            <span className="block">150 Documented Failure Modes.</span>
            <span className="block font-semibold">One Integrated Decision System.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <motion.button
              onClick={scrollToContent}
              whileHover={{ y: -2, boxShadow: "0 6px 24px hsl(348 85% 47% / 0.25)" }}
              whileTap={{ scale: 0.98 }}
              className="inline-block bg-primary text-primary-foreground px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm uppercase tracking-[0.15em] font-bold transition-all hover:bg-primary/90 cursor-pointer"
            >
              Explore the System
            </motion.button>

            <motion.button
              onClick={scrollToAccess}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block border border-foreground/15 text-foreground px-8 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm uppercase tracking-[0.15em] font-bold transition-all hover:border-foreground/30 cursor-pointer bg-transparent"
            >
              View Published Work
            </motion.button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToContent}
          className="absolute bottom-8 text-muted-foreground/50 hover:text-foreground transition-colors"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          aria-label="Scroll down"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Mobile red bar at top */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-1 bg-primary" />
    </section>
  );
};

export default HeroSection;
