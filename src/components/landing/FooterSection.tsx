const FooterSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 sm:py-16">
      <div className="content-container">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          <div>
            <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-secondary-foreground/70">Framework</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li><button onClick={() => scrollTo("problem-section")} className="text-secondary-foreground/60 hover:text-primary transition-colors">Overview</button></li>
              <li><button onClick={() => scrollTo("problem-section")} className="text-secondary-foreground/60 hover:text-primary transition-colors">Operational Intelligence System</button></li>
              <li><button onClick={() => scrollTo("problem-section")} className="text-secondary-foreground/60 hover:text-primary transition-colors">Leadership Matrix™</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-secondary-foreground/70">Publications</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li><span className="text-secondary-foreground/60">AI Solved Business Problems</span></li>
              <li><a href="https://mulalic.ai-studio.wiki/" target="_blank" rel="noopener noreferrer" className="text-secondary-foreground/60 hover:text-primary transition-colors">Previous Titles</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-secondary-foreground/70">Professional Access</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li><button onClick={() => scrollTo("access-options")} className="text-secondary-foreground/60 hover:text-primary transition-colors">Individual Access</button></li>
              <li><button onClick={() => scrollTo("access-options")} className="text-secondary-foreground/60 hover:text-primary transition-colors">Corporate Access</button></li>
              <li><button onClick={() => scrollTo("access-options")} className="text-secondary-foreground/60 hover:text-primary transition-colors">Executive Simulation Application</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-3 sm:mb-4 text-secondary-foreground/70">Contact</h4>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li><a href="mailto:mulalic.davor@outlook.com" className="text-secondary-foreground/60 hover:text-primary transition-colors break-all">mulalic.davor@outlook.com</a></li>
              <li><a href="mailto:mulalic.davor@outlook.com?subject=Executive Advisory Inquiry" className="text-secondary-foreground/60 hover:text-primary transition-colors">Executive Advisory</a></li>
              <li><a href="mailto:mulalic.davor@outlook.com?subject=AI Strategy Consulting Inquiry" className="text-secondary-foreground/60 hover:text-primary transition-colors">AI Strategy Consulting</a></li>
              <li><a href="mailto:mulalic.davor@outlook.com?subject=Speaking Engagement Inquiry" className="text-secondary-foreground/60 hover:text-primary transition-colors">Speaking Engagement</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 pt-5 sm:pt-6">
          <p className="text-[10px] sm:text-xs text-secondary-foreground/40 text-center">
            © 2026 Davor Mulalić. All rights reserved. AISBP Framework™ and The Leadership Matrix™ are trademarks.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
