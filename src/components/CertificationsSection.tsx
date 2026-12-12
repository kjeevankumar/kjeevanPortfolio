import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ExternalLink, Code2, Bot, Cpu, BarChart3, Terminal, Briefcase } from 'lucide-react';
import { Button } from "@/components/ui/button";

interface CertificationsSectionProps {
  isVisible: boolean;
}

const CertificationsSection: React.FC<CertificationsSectionProps> = ({ isVisible }) => {
  const certifications = [
    {
      title: 'Mastering Python',
      platform: 'Infosys Springboard',
      date: 'November 2025',
      domain: 'Python',
      icon: Terminal,
      link: 'https://drive.google.com/file/d/1JYcY_bpTMmYN6MY6CShq1EMiGAENlSNL/view?usp=sharing'
    },
    {
      title: 'Introduction to Artificial Intelligence',
      platform: 'IBM / Coursera',
      date: 'August 2025',
      domain: 'Artificial Intelligence',
      icon: Bot,
      link: 'https://drive.google.com/file/d/1frdUpdhfIxacQ92W9Pb9ITa8lMuFCDHE/view?usp=sharing'
    },
    {
      title: 'Python Full Course',
      platform: 'GeeksforGeeks',
      date: 'July 2025',
      domain: 'Python',
      icon: Code2,
      link: 'https://drive.google.com/file/d/1Kbzgki5gvfa_huk5UZstW3e9UK5WsBf7/view?usp=sharing'
    },
    {
      title: 'Fundamental AI Concepts',
      platform: 'Microsoft',
      date: 'February 2025',
      domain: 'Artificial Intelligence',
      icon: Cpu,
      link: 'https://drive.google.com/file/d/18skDX_4KsXN7s_-A0KZwbkelx24DiNRF/view?usp=sharing'
    },
    {
      title: 'Introduction to Data Science',
      platform: 'Cisco Networking Academy',
      date: 'February 2025',
      domain: 'Data Science',
      icon: BarChart3,
      link: 'https://drive.google.com/file/d/1DnSlbH9GLNLwz5w28crbpYT3wwGUlGTv/view?usp=sharing'
    },
    {
      title: 'Project Management Job Simulation',
      platform: 'Accenture / Forage',
      date: '2024',
      domain: 'Delivery',
      icon: Briefcase,
      link: 'https://drive.google.com/file/d/1XynfClwcjKaLStJbmq18z4PIE1X0lSIi/view?usp=sharing'
    }
  ];

  return (
    <section id="certifications" data-animate className="section-container bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-badge">Certifications</span>
          <h2 className="section-title">Professional Certifications</h2>
          <p className="section-subtitle">
            Verified credentials in Python, AI, Data Science, and project delivery
          </p>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {certifications.map((cert, index) => (
            <Card key={index} className="group card-interactive">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <cert.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-secondary text-secondary-foreground">
                    {cert.domain}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {cert.title}
                </h3>

                <p className="text-primary font-semibold text-sm mb-4">
                  {cert.platform}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {cert.date}
                  </span>
                  <a href={cert.link} target="_blank" rel="noopener noreferrer">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:text-primary hover:bg-primary/10 rounded-lg"
                    >
                      Verify
                      <ExternalLink className="w-3 h-3 ml-1" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
