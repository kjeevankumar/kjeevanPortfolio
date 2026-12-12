import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Code, Brain, Cpu, Sparkles, Workflow, Server } from 'lucide-react';
import { motion } from 'framer-motion';

interface SkillsSectionProps {
  isVisible: boolean;
}

type SkillTier = 'Core' | 'Applied' | 'Working';

interface SkillItem {
  name: string;
  tier: SkillTier;
}

const SkillsSection: React.FC<SkillsSectionProps> = ({ isVisible }) => {
  const skillCategories: {
    title: string;
    icon: React.ElementType;
    skills: SkillItem[];
  }[] = [
    {
      title: 'Programming & Data',
      icon: Code,
      skills: [
        { name: 'Python', tier: 'Core' },
        { name: 'SQL', tier: 'Applied' },
        { name: 'NumPy & Pandas', tier: 'Core' },
        { name: 'EDA & Matplotlib', tier: 'Applied' },
      ]
    },
    {
      title: 'Machine Learning',
      icon: Brain,
      skills: [
        { name: 'Scikit-learn', tier: 'Core' },
        { name: 'Feature Engineering', tier: 'Applied' },
        { name: 'Anomaly Detection', tier: 'Applied' },
        { name: 'Cross-Validation & Tuning', tier: 'Working' },
      ]
    },
    {
      title: 'Deep Learning',
      icon: Cpu,
      skills: [
        { name: 'PyTorch', tier: 'Applied' },
        { name: 'TensorFlow', tier: 'Applied' },
        { name: 'CNN / RNN / LSTM', tier: 'Applied' },
        { name: 'Transfer Learning', tier: 'Working' },
      ]
    },
    {
      title: 'Generative AI & LLMs',
      icon: Sparkles,
      skills: [
        { name: 'RAG & Embeddings', tier: 'Core' },
        { name: 'Google Gemini API', tier: 'Core' },
        { name: 'Transformers & Hugging Face', tier: 'Applied' },
        { name: 'Vector DBs & Fine-tuning', tier: 'Applied' },
      ]
    },
    {
      title: 'Agentic AI & Automation',
      icon: Workflow,
      skills: [
        { name: 'LangGraph & LangChain', tier: 'Core' },
        { name: 'Multi-Agent Memory Systems', tier: 'Core' },
        { name: 'Tool Calling, MCP & Guardrails', tier: 'Applied' },
        { name: 'n8n & Pydantic', tier: 'Applied' },
      ]
    },
    {
      title: 'Backend, APIs & UI',
      icon: Server,
      skills: [
        { name: 'FastAPI & REST APIs', tier: 'Core' },
        { name: 'WebSockets (Real-Time Audio)', tier: 'Applied' },
        { name: 'React, Next.js & Streamlit', tier: 'Core' },
        { name: 'Git & GitHub Workflows', tier: 'Core' },
      ]
    },
  ];

  const getTierClasses = (tier: SkillTier) => {
    switch (tier) {
      case 'Core':
        return 'bg-primary/15 text-primary border border-primary/25';
      case 'Applied':
        return 'bg-accent/15 text-accent border border-accent/25';
      default:
        return 'bg-secondary text-muted-foreground border border-border/60';
    }
  };

  return (
    <section id="skills" data-animate className="section-container bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-badge">Skills</span>
          <h2 className="section-title">Technical Stack</h2>
          <p className="section-subtitle">
            Technologies organized by domain and hands-on engineering depth
          </p>
        </div>

        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Card className="group card-interactive overflow-hidden h-full">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                      <category.icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-foreground">{category.title}</h3>
                  </div>

                  <div className="space-y-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-secondary/40 border border-border/40"
                      >
                        <span className="text-sm font-medium text-foreground truncate">
                          {skill.name}
                        </span>
                        <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-md shrink-0 ${getTierClasses(skill.tier)}`}>
                          {skill.tier}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
