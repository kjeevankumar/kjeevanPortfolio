import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Bot, Globe, Cpu, Database, Users, ArrowUpRight } from 'lucide-react';

interface ExperienceSectionProps {
  isVisible: boolean;
}

const ExperienceSection: React.FC<ExperienceSectionProps> = ({ isVisible }) => {
  const experience = [
    {
      title: 'Founder',
      company: 'G1 Digitalizing',
      type: 'Venture',
      duration: 'Present',
      active: true,
      icon: Briefcase,
      summary: 'Founded an independent web engineering studio delivering responsive, business-tailored websites from architecture through Vercel deployment.',
      focus: ['Web Engineering', 'Client Delivery', 'UI Architecture'],
      link: 'https://g1digitalizing.vercel.app/',
      linkLabel: 'Visit Site',
    },
    {
      title: 'AI Engineer Intern',
      company: 'TheSmartBridge',
      type: 'Internship',
      duration: 'Present',
      active: true,
      icon: Bot,
      summary: 'Building applied LLM orchestration workflows, prompt pipelines, and scalable Python backend integrations for real-world AI systems.',
      focus: ['Generative AI', 'LLM Orchestration', 'Backend APIs'],
      link: 'https://thesmartbridge.com/',
      linkLabel: 'Company',
    },
    {
      title: 'Green Intern',
      company: '1M1B Foundation',
      type: 'Internship',
      duration: 'Jul 2025 – Dec 2025',
      active: false,
      icon: Globe,
      summary: 'Developed FFT-based signal preprocessing and anomaly validation workflows to detect leakage patterns in industrial telemetry.',
      focus: ['Signal Analytics', 'Anomaly Detection', 'Model Validation'],
      link: 'https://drive.google.com/file/d/1WExsJJJajy-ChiyG5sWEHBggCNGahd5h/view?usp=sharing',
      linkLabel: 'Certificate',
    },
    {
      title: 'Artificial Intelligence Intern',
      company: 'CODEC Technologies',
      type: 'Internship',
      duration: '2025',
      active: false,
      icon: Cpu,
      summary: 'Delivered practical machine learning workflows across dataset preparation, baseline benchmarking, and inference packaging.',
      focus: ['Applied ML', 'Benchmarking', 'Deployment'],
      link: 'https://drive.google.com/file/d/1FjcBhsfRfbKLyUjcsf28JpqJtCUPE3Ch/view?usp=sharing',
      linkLabel: 'Certificate',
    },
    {
      title: 'AI & Data Analytics Virtual Intern',
      company: 'AICTE Shell Edunet Foundation',
      type: 'Internship',
      duration: 'May 2025 – Jun 2025',
      active: false,
      icon: Database,
      summary: 'Built reproducible preprocessing and predictive modeling pipelines for sustainability-focused datasets during a 4-week cohort.',
      focus: ['Data Analytics', 'Green Tech', 'Preprocessing'],
      link: 'https://drive.google.com/file/d/1_q-FW4sw9jF1QuLOZ4Cit8vQH85nZJYt/view?usp=sharing',
      linkLabel: 'Certificate',
    },
    {
      title: 'Programming Instructor (C)',
      company: 'Linux Computer Coaching Center',
      type: 'Teaching',
      duration: 'Jan 2023 – Apr 2023',
      active: false,
      icon: Users,
      summary: 'Instructed and mentored 20+ students in C fundamentals, pointers, memory management, and structured algorithmic thinking.',
      focus: ['C Programming', 'DSA Foundations', 'Mentorship'],
    }
  ];

  return (
    <section id="experience" data-animate className="section-container bg-background">
      <div className="container mx-auto max-w-5xl">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-badge">Experience</span>
          <h2 className="section-title">Professional Journey</h2>
          <p className="section-subtitle">
            Verified roles across engineering leadership, AI internships, and technical instruction
          </p>
        </div>

        <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Subtle vertical timeline rail on desktop */}
          <div className="hidden md:block absolute left-7 top-4 bottom-4 w-px bg-border" />

          <div className="space-y-4">
            {experience.map((exp, index) => (
              <div key={index} className="relative md:pl-16">
                {/* Timeline node */}
                <div
                  className={`hidden md:flex absolute left-[21px] top-6 w-3.5 h-3.5 rounded-full border-2 border-background items-center justify-center z-10 ${
                    exp.active ? 'bg-primary ring-4 ring-primary/20' : 'bg-muted-foreground/40'
                  }`}
                />

                <Card
                  className={`group card-interactive rounded-2xl ${
                    exp.active ? 'border-primary/40 ring-1 ring-primary/15' : ''
                  }`}
                >
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            exp.active
                              ? 'bg-primary/15 text-primary'
                              : 'bg-secondary text-muted-foreground group-hover:text-primary group-hover:bg-primary/10'
                          }`}
                        >
                          <exp.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                              {exp.title}
                            </h3>
                            <span className="text-xs font-medium text-muted-foreground">·</span>
                            <span className="text-sm sm:text-base font-semibold text-primary">
                              {exp.company}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <span>{exp.type}</span>
                            <span>•</span>
                            <span className={exp.active ? 'text-primary font-semibold inline-flex items-center gap-1.5' : ''}>
                              {exp.active && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
                              {exp.duration}
                            </span>
                          </div>
                        </div>
                      </div>

                      {exp.link && exp.linkLabel && (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border border-border/70 bg-secondary/40 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors self-start shrink-0"
                        >
                          {exp.linkLabel}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed sm:pl-[54px] mb-3">
                      {exp.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 sm:pl-[54px]">
                      {exp.focus.map((item) => (
                        <span
                          key={item}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-secondary/70 text-secondary-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
