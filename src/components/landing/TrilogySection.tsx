import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Monitor, Target, X, ChevronLeft, ChevronRight } from "lucide-react";
import bookCover from "@/assets/book-cover.jpg";
import dashboard from "@/assets/dashboard.png";
import webappScreenshot2 from "@/assets/webapp-screenshot-2.png";
import webappScreenshot21 from "@/assets/webapp-screenshot-2-1.png";
import webappScreenshot3 from "@/assets/webapp-screenshot-3.png";
import webappScreenshot4 from "@/assets/webapp-screenshot-4.png";
import webappScreenshot41 from "@/assets/webapp-screenshot-4-1.png";
import matrixScreenshot2 from "@/assets/matrix-screenshot-2.png";
import matrixScreenshot3 from "@/assets/matrix-screenshot-3.png";
import matrixScreenshot4 from "@/assets/matrix-screenshot-4.png";
import matrixScreenshot5 from "@/assets/matrix-screenshot-5.png";
import matrixScreenshot6 from "@/assets/matrix-screenshot-6.png";
import matrixScreenshot7 from "@/assets/matrix-screenshot-7.png";
import matrixScreenshot8 from "@/assets/matrix-screenshot-8.png";
import matrixScreenshot9 from "@/assets/matrix-screenshot-9.png";

interface ImageItem {
  src: string;
  alt: string;
  isBook?: boolean;
}

const cards = [
  {
    icon: BookOpen,
    label: "Strategic Field Manual",
    title: "AI Solved Business Problems",
    description:
      "A structured documentation of recurring operational breakdowns across 10 industries, including conservative ROI models and documented recovery paths.",
    images: [
      { src: bookCover, alt: "AI Solved Business Problems book cover", isBook: true },
    ] as ImageItem[],
  },
  {
    icon: Monitor,
    label: "Operational Intelligence System",
    title: "AISBP Operational Intelligence System",
    description:
      "An interactive executive decision environment built on the AISBP Framework™. Navigate indexed problems, execute structured prompts, and model financial consequences.",
    images: [
      { src: dashboard, alt: "AISBP Dashboard overview" },
      { src: webappScreenshot2, alt: "OIS problem navigation" },
      { src: webappScreenshot21, alt: "OIS prompt execution" },
      { src: webappScreenshot3, alt: "OIS financial modeling" },
      { src: webappScreenshot4, alt: "OIS decision environment" },
      { src: webappScreenshot41, alt: "OIS analysis view" },
    ] as ImageItem[],
  },
  {
    icon: Target,
    label: "Executive Simulation Environment",
    title: "The Leadership Matrix™",
    description:
      "A structured crisis simulation designed for senior operational leaders navigating multi-vector pressure, capital constraints, and organizational friction.",
    images: [
      { src: matrixScreenshot2, alt: "Leadership Matrix simulation" },
      { src: matrixScreenshot3, alt: "Leadership Matrix crisis scenario" },
      { src: matrixScreenshot4, alt: "Leadership Matrix pressure model" },
      { src: matrixScreenshot5, alt: "Leadership Matrix constraints" },
      { src: matrixScreenshot6, alt: "Leadership Matrix decision tree" },
      { src: matrixScreenshot7, alt: "Leadership Matrix outcomes" },
      { src: matrixScreenshot8, alt: "Leadership Matrix analysis" },
      { src: matrixScreenshot9, alt: "Leadership Matrix summary" },
    ] as ImageItem[],
  },
];

const TrilogySection = () => {
  const [lightbox, setLightbox] = useState<{ images: ImageItem[]; index: number } | null>(null);

  const openLightbox = (images: ImageItem[], index: number) => {
    setLightbox({ images, index });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "";
  };

  const navigate = (dir: -1 | 1) => {
    if (!lightbox) return;
    const next = (lightbox.index + dir + lightbox.images.length) % lightbox.images.length;
    setLightbox({ ...lightbox, index: next });
  };

  return (
    <>
      <section className="section-spacing bg-muted/40">
        <div className="content-container">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="heading-lg text-center text-foreground mb-14"
          >
            The Integrated System
          </motion.h2>

          <div className="space-y-16 lg:space-y-20">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="bg-card red-top-border p-6 sm:p-8 lg:p-10 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <card.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-primary font-semibold">
                    {card.label}
                  </p>
                </div>
                <h3 className="text-base sm:text-lg font-bold uppercase tracking-wide text-foreground mb-3">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-8 max-w-[720px]">
                  {card.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                  {card.images.map((img, idx) => (
                    <motion.button
                      key={idx}
                      type="button"
                      onClick={() => openLightbox(card.images, idx)}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="overflow-hidden rounded border border-border/60 shadow-[0_1px_4px_0_hsl(var(--foreground)/0.06)] hover:shadow-[0_3px_12px_0_hsl(var(--foreground)/0.10)] transition-shadow duration-300 cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        className={`w-full h-auto object-cover ${
                          img.isBook ? "max-w-[180px] mx-auto" : ""
                        }`}
                        loading="lazy"
                      />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/90 backdrop-blur-sm"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[110] text-background/80 hover:text-background transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Navigation arrows */}
            {lightbox.images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                  className="absolute left-3 sm:left-6 z-[110] text-background/70 hover:text-background transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-8 h-8 sm:w-10 sm:h-10" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(1); }}
                  className="absolute right-3 sm:right-6 z-[110] text-background/70 hover:text-background transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-8 h-8 sm:w-10 sm:h-10" />
                </button>
              </>
            )}

            {/* Image */}
            <motion.img
              key={lightbox.index}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              src={lightbox.images[lightbox.index].src}
              alt={lightbox.images[lightbox.index].alt}
              className="max-w-[92vw] max-h-[88vh] object-contain rounded shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Counter */}
            {lightbox.images.length > 1 && (
              <p className="absolute bottom-4 sm:bottom-6 text-background/60 text-xs sm:text-sm tracking-wider">
                {lightbox.index + 1} / {lightbox.images.length}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TrilogySection;
