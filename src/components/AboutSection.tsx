import React, { useState } from 'react';
import { Download, Compass, ShieldCheck, Zap, MapPin } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

interface AboutSectionProps {
  isVisible: boolean;
}

const AboutSection: React.FC<AboutSectionProps> = ({ isVisible }) => {
  const { toast } = useToast();
  const [isDownloading, setIsDownloading] = useState(false);

  const handleResumeDownload = () => {
    setIsDownloading(true);
    window.open('./K_Jeevan_Kumar_Resume.pdf', '_blank', 'noopener,noreferrer');
    toast({
      title: "Resume Opened",
      description: "Opening K_Jeevan_Kumar_Resume.pdf in a new tab.",
    });
    setTimeout(() => setIsDownloading(false), 800);
  };

  const pillars = [
    {
      icon: Compass,
      title: 'Architecture First',
      detail: 'Typed state graphs & clean APIs over brittle prompt chains.',
    },
    {
      icon: Zap,
      title: 'End-to-End Ownership',
      detail: 'From model pipelines to deployed, responsive interfaces.',
    },
    {
      icon: ShieldCheck,
      title: 'Measured Reliability',
      detail: 'Validated on latency, accuracy, and real-world edge cases.',
    },
  ];

  return (
    <section id="about" data-animate className="section-container bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-badge">About Me</span>
          <h2 className="section-title">How I Build</h2>
          <p className="section-subtitle">
            Practical AI engineering focused on clarity, reliability, and fast execution
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Portrait */}
          <div className={`lg:col-span-5 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
              <div className="relative bg-card rounded-3xl shadow-xl overflow-hidden border border-border/60 aspect-[4/3] sm:aspect-[5/4]">
                <img
                  src="./about-profile.jpg"
                  alt="K. Jeevan Kumar"
                  className="block w-full h-full object-cover object-center dark:brightness-90 dark:contrast-105"
                />
                <div className="hidden dark:block pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />
              </div>
            </div>
          </div>

          {/* Concise Bio + 3 Pillars + CTA */}
          <div className={`lg:col-span-7 space-y-5 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <p className="text-muted-foreground leading-relaxed text-base">
              I turn applied AI ideas into dependable software — combining stateful agent workflows, low-latency audio pipelines, and maintainable web engineering.
            </p>

            <div className="space-y-3">
              {pillars.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-3.5 px-4 py-3 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <div className="text-sm">
                    <span className="font-bold text-foreground">{item.title}</span>
                    <span className="text-muted-foreground"> — {item.detail}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                onClick={handleResumeDownload}
                disabled={isDownloading}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl px-6 h-11 font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
              >
                {isDownloading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Downloading...
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download Resume
                  </span>
                )}
              </Button>

              <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                Telangana, India • Remote &amp; On-Site
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
