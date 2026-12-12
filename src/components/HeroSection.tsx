import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, Linkedin, Github, Mail } from 'lucide-react';

interface HeroSectionProps {
  scrollToSection: (sectionId: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ scrollToSection }) => {
  const resumeUrl = './K_Jeevan_Kumar_Resume.pdf';

  return (
    <div className="min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center relative pt-20 pb-10 sm:pt-24 sm:pb-12 px-4">
      {/* Subtle static ambient depth */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-1/4 right-1/4 w-[520px] h-[520px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:80px_80px] opacity-15" />
      </div>

      <div className="container mx-auto px-1 sm:px-4 md:px-6 relative z-10 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-7 sm:gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-5 sm:space-y-6 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-semibold border border-primary/20 shadow-sm max-w-full leading-snug">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span>Open to Entry-Level AI / ML &amp; GenAI Roles</span>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <h1 className="text-[1.7rem] sm:text-4xl md:text-5xl lg:text-[2.85rem] xl:text-[3.5rem] font-bold text-foreground leading-[1.12] tracking-tight">
                <span>K. </span>
                <span className="text-gradient whitespace-nowrap">Jeevan Kumar</span>
              </h1>

              <p className="text-sm sm:text-lg md:text-xl font-semibold text-muted-foreground">
                AI / ML Engineer <span className="text-primary">•</span> Generative AI <span className="text-primary">•</span> Agentic Systems
              </p>
            </div>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Building autonomous multi-agent systems, real-time voice interfaces, and scalable full-stack products.
            </p>

            {/* Primary CTA Buttons & Social Links */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 justify-center lg:justify-start pt-1 sm:pt-2">
              <Button
                onClick={() => scrollToSection('projects')}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-5 sm:px-7 h-11 sm:h-12 text-sm sm:text-base font-semibold shadow-lg transition-all group"
              >
                View Projects
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-xl px-4 sm:px-6 h-11 sm:h-12 text-sm sm:text-base font-semibold border-border/70 hover:border-primary/50 hover:bg-primary/5 transition-all"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Resume
                </Button>
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href="https://www.linkedin.com/in/kjeevankumar944"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-10 h-10 rounded-xl bg-secondary border border-border/50 flex items-center justify-center hover:bg-[#0A66C2] hover:border-[#0A66C2] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-white transition-colors" />
                </a>
                <a
                  href="https://github.com/kjeevankumar?tab=repositories"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-10 h-10 rounded-xl bg-secondary border border-border/50 flex items-center justify-center hover:bg-foreground hover:border-foreground transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4 text-muted-foreground group-hover:text-background transition-colors" />
                </a>
                <a
                  href="mailto:kjeevankumar944@gmail.com"
                  className="group w-10 h-10 rounded-xl bg-secondary border border-primary/20 flex items-center justify-center hover:bg-primary hover:border-primary transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Clean Portrait Frame */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 via-accent/15 to-transparent rounded-full blur-2xl" />
              <div className="relative w-44 h-44 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-[360px] xl:h-[360px] rounded-full overflow-hidden border-2 border-primary/30 shadow-2xl bg-card">
                <img
                  src="./lovable-uploads/12c910ed-b896-47a9-aa87-7d3591664f02.png"
                  alt="K. Jeevan Kumar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
