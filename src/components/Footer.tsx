import React from 'react';
import { Linkedin, Github, Mail, Terminal, Code2, ArrowUp } from 'lucide-react';

interface FooterProps {
  scrollToSection?: (sectionId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ scrollToSection }) => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Skills', id: 'skills' },
    { label: 'Education', id: 'education' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'About', id: 'about' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/kjeevankumar944', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/kjeevankumar?tab=repositories', label: 'GitHub' },
    { icon: Mail, href: 'mailto:kjeevankumar944@gmail.com', label: 'Email' },
  ];

  const handleNavigate = (sectionId: string) => {
    if (scrollToSection) {
      scrollToSection(sectionId);
      return;
    }
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-slate-950 text-slate-100 border-t border-border/60 overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />

      {/* Main Footer */}
      <div className="relative container mx-auto px-4 sm:px-6 pt-8 pb-20 sm:py-14 md:py-16 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 md:gap-12 mb-8 sm:mb-12">
          {/* Brand */}
          <div className="col-span-2 space-y-4 md:space-y-5 pr-12 md:pr-0">
            <button
              type="button"
              onClick={() => handleNavigate('')}
              className="text-2xl sm:text-3xl font-bold inline-block text-white hover:opacity-80 transition-opacity"
            >
              JK<span className="text-primary">.</span>
            </button>
            <p className="text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
              Personal engineering portfolio showcasing applied machine learning systems, agentic architectures, and full-stack software.
            </p>
            <div className="flex gap-2.5 sm:gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/10 hover:bg-primary text-white flex items-center justify-center transition-all duration-300 hover:scale-105"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - smooth scroll without altering HashRouter route */}
          <div className="col-span-1 space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <nav className="flex flex-col gap-2 sm:gap-2.5">
              {quickLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  className="text-left text-slate-400 hover:text-primary transition-colors text-xs sm:text-sm w-fit"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Connect / Details */}
          <div className="col-span-1 space-y-3 sm:space-y-4">
            <h4 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-white">Details</h4>
            <div className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm text-slate-400">
              <p>Telangana, India</p>
              <button
                type="button"
                onClick={() => handleNavigate('contact')}
                className="block text-left text-primary hover:underline font-medium w-fit"
              >
                Contact Form
              </button>
              <a
                href="./K_Jeevan_Kumar_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-slate-300 hover:text-primary transition-colors w-fit"
              >
                Resume PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col items-center gap-2.5 sm:gap-4 text-center md:flex-row md:justify-between md:text-left">
          <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" /> Engineered by K. Jeevan Kumar
          </p>
          <p className="text-xs sm:text-sm text-slate-400">
            © {currentYear} All rights reserved
          </p>
          <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-2">
            <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            Built with React + TailwindCSS
          </p>
        </div>
      </div>

      {/* Back to top button */}
      <button
        type="button"
        onClick={() => handleNavigate('')}
        className="absolute top-6 right-4 sm:top-8 sm:right-6 w-10 h-10 md:w-11 md:h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  );
};

export default Footer;
