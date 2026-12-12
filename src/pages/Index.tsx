import React, { Suspense, lazy, useState } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '@/components/HeroSection';
import FloatingNav from '@/components/FloatingNav';
import AnimatedSection from '@/components/AnimatedSection';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import { ThemeProvider } from '@/hooks/use-theme';

const ProjectsSection = lazy(() => import('@/components/ProjectsSection'));
const ExperienceSection = lazy(() => import('@/components/ExperienceSection'));
const SkillsSection = lazy(() => import('@/components/SkillsSection'));
const EducationSection = lazy(() => import('@/components/EducationSection'));
const CertificationsSection = lazy(() => import('@/components/CertificationsSection'));
const GitHubSection = lazy(() => import('@/components/GitHubSection'));
const AboutSection = lazy(() => import('@/components/AboutSection'));
const ContactSection = lazy(() => import('@/components/ContactSection'));
const Footer = lazy(() => import('@/components/Footer'));
const AIChatbot = lazy(() => import('@/components/AIChatbot'));

const Index = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === '') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <ThemeProvider>
      <ScrollProgressBar />

      <Suspense fallback={null}>
        <AIChatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      </Suspense>

      <div className="flex flex-col min-h-screen bg-background">
        <FloatingNav
          scrollToSection={scrollToSection}
          isChatOpen={isChatOpen}
          onCloseChat={() => setIsChatOpen(false)}
        />

        <main className="flex-1 flex flex-col">
          <motion.section
            id="hero"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <HeroSection scrollToSection={scrollToSection} />
          </motion.section>

          <Suspense fallback={null}>
            <AnimatedSection id="projects" direction="up">
              <ProjectsSection isVisible={true} />
            </AnimatedSection>

            <AnimatedSection id="experience" direction="up">
              <ExperienceSection isVisible={true} />
            </AnimatedSection>

            <AnimatedSection id="skills" direction="up">
              <SkillsSection isVisible={true} />
            </AnimatedSection>

            <AnimatedSection id="education" direction="up">
              <EducationSection isVisible={true} />
            </AnimatedSection>

            <AnimatedSection id="certifications" direction="up">
              <CertificationsSection isVisible={true} />
            </AnimatedSection>

            <AnimatedSection id="github" direction="up">
              <GitHubSection isVisible={true} />
            </AnimatedSection>

            <AnimatedSection id="about" direction="up">
              <AboutSection isVisible={true} />
            </AnimatedSection>

            <AnimatedSection id="contact" direction="up">
              <ContactSection isVisible={true} />
            </AnimatedSection>
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer scrollToSection={scrollToSection} />
        </Suspense>
      </div>
    </ThemeProvider>
  );
};

export default Index;
