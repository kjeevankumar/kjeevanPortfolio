import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, FileText, TrendingUp, Search, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CaseStudyModal, { type Project } from './CaseStudyModal';

interface ProjectsSectionProps {
  isVisible: boolean;
}

const ProjectsSection: React.FC<ProjectsSectionProps> = ({ isVisible }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: 'Multi-Agent DocPilot AI',
      description: 'Enterprise document review assistant that grounds contract analysis in corporate policy history rather than isolated single-pass prompts.',
      tech: ['FastAPI', 'Next.js', 'Google Gemini', 'Vectorize Hindsight', 'SSE', 'OCR'],
      category: 'Agentic AI',
      features: [
        '10-step autonomous multi-agent pipeline for OCR, clause segmentation & risk scoring',
        'Vectorize Hindsight persistent memory recalling precedents & corporate policies',
        'Human-in-the-loop Teach Agent, memory-augmented chat & PDF/JSON/Markdown export'
      ],
      impact: 'Persistent multi-contract risk calibration and human-in-the-loop governance',
      duration: '2026 • Hackathon Submission',
      demo: '#',
      github: 'https://github.com/kjeevankumar/DocPilotAI',
      image: './projects/docpilot-ai.jpg',
      hasDemo: false,
      metrics: { accuracy: '10-Step Pipeline', type: 'Multi-Agent AI' },
      caseStudy: {
        problem: 'Enterprise contract reviews require checking clauses against evolving corporate policies and past precedents, which single-pass LLM prompts frequently forget or miscalibrate.',
        solution: 'Built a 10-step autonomous multi-agent document intelligence platform using FastAPI, Next.js, and Google Gemini backed by Vectorize Hindsight persistent memory.',
        methodology: 'Implemented OCR, document classification, entity extraction, clause segmentation, risk scoring, and executive summary generation with real-time SSE progress streaming and a human-in-the-loop Teach Agent interface.',
        results: [
          '10-step autonomous contract intelligence pipeline with real-time SSE streaming',
          'Persistent precedent and policy memory via Vectorize Hindsight across contract reviews',
          'Memory-augmented cross-contract Q&A chat and Teach Agent feedback loop',
          'Structured PDF, JSON, and Markdown audit report export'
        ],
        futureImprovements: ['Role-based enterprise approval workflows', 'Automated clause redline suggestions', 'Multi-language contract support', 'ERP & CLM webhook integrations']
      }
    },
    {
      title: 'AI Calling Sales Agent',
      description: 'Natural voice sales assistant eliminating rigid IVR menus and high-latency STT-LLM-TTS cascades over live phone lines.',
      tech: ['Gemini Live API', 'WebSockets', 'Twilio', 'FastAPI', 'React (Vite)', 'SQLAlchemy'],
      category: 'Voice AI',
      features: [
        'Bidirectional WebSockets with in-memory G.711 mu-law transcoding & resampling',
        'Dynamic prompt injection from lead profiles for multilingual calls with interruption handling',
        'Automated post-call transcripts, sentiment summaries, SQLite storage & Excel export'
      ],
      impact: 'Real-time low-latency speech-to-speech telephony automation',
      duration: '2026',
      demo: '#',
      github: 'https://github.com/kjeevankumar/AI-Calling-Sales-agent-',
      image: './projects/ai-calling-agent.jpg',
      hasDemo: false,
      metrics: { accuracy: 'Real-Time Voice', type: 'Bidirectional Audio' },
      caseStudy: {
        problem: 'Traditional automated phone trees rely on rigid IVR menus or slow STT-LLM-TTS cascades that feel unnatural and fail when callers interrupt.',
        solution: 'Engineered a real-time speech-to-speech outbound/inbound voice sales agent connecting Twilio telephony directly to Gemini Live API native audio via bidirectional WebSockets.',
        methodology: 'Built a FastAPI WebSocket bridge handling in-memory G.711 mu-law audio transcoding and resampling, dynamic lead-profile prompt injection, and a React (Vite) operator dashboard backed by SQLAlchemy (SQLite).',
        results: [
          'Low-latency bidirectional voice streaming with natural interruption handling',
          'Multilingual multi-turn sales conversations personalized per lead profile',
          'CSV lead upload, campaign dialing, and automated post-call sentiment summaries',
          'Structured SQLite call logs with one-click Excel report export'
        ],
        futureImprovements: ['CRM bi-directional sync (HubSpot / Salesforce)', 'Live call whisper & human takeover', 'Automated Voicemail detection', 'Analytics cohort dashboard']
      }
    },
    {
      title: 'LangGraph Agentic AI Chatbot',
      description: 'Extensible AI workspace separating graph orchestration, tool execution, and UI state into independent runnable modes.',
      tech: ['LangGraph', 'LangChain', 'Groq', 'Tavily', 'Streamlit', 'Python'],
      category: 'Agentic AI',
      features: [
        'LangGraph state graphs with conditional routing for autonomous Tavily web search',
        'Groq model selection with persistent multi-turn Streamlit session chat history',
        'AI news workflow (fetch, summarize, status nodes) with headlines, key points & sources'
      ],
      impact: 'Clean typed-state agent orchestration with modular graph/node/service architecture',
      duration: '2026',
      demo: '#',
      github: 'https://github.com/kjeevankumar/Agentic-Chatbot',
      image: './projects/langgraph-chatbot.jpg',
      hasDemo: false,
      metrics: { accuracy: '3 Agent Modes', type: 'LangGraph' },
      caseStudy: {
        problem: 'Static LLM chatbots hallucinate on current events and tightly couple UI logic with model orchestration, making workflows difficult to extend.',
        solution: 'Built a modular LangGraph workspace separating graph state, node logic, tool calls, services, and Streamlit UI across three selectable agentic modes.',
        methodology: 'Implemented typed LangGraph state graphs with conditional tool-calling edges to Tavily web search, Groq inference model switching, API-key validation, and a dedicated AI-news digest pipeline.',
        results: [
          'Autonomous conditional routing deciding when to invoke Tavily web search',
          'Three production-structured modes: Multi-Turn Chat, Web Search Agent & AI News Digest',
          'Typed state definitions and clean modular graph/node/tool/service/UI separation',
          'Structured news summaries complete with headlines, key points, and source URLs'
        ],
        futureImprovements: ['Streaming token telemetry per graph node', 'User-uploaded document RAG tool', 'Persistent conversation database', 'Automated scheduled news digests']
      }
    },
    {
      title: 'Leak Guard AI',
      description: 'Industrial monitoring prototype built to catch underground storage and pipeline leaks early before environmental damage escalates.',
      tech: ['Python', 'FFT Signal Analysis', 'Scikit-learn', 'Pandas', 'Matplotlib'],
      category: 'AI/ML',
      features: [
        'Sensor-based pipeline and underground tank abnormal leakage detection',
        'Data preprocessing, FFT-based signal analysis, anomaly detection & model validation',
        'Visualized detection diagnostics to support real-world industrial monitoring'
      ],
      impact: 'Early anomaly detection for environmental protection and industrial safety',
      duration: 'July 2025 – Dec 2025',
      demo: '#',
      github: 'https://github.com/kjeevankumar?tab=repositories',
      image: './projects/leak-guard-ai.jpg',
      hasDemo: false,
      metrics: { accuracy: 'FFT + Anomaly ML', type: 'Signal Telemetry' },
      caseStudy: {
        problem: 'Industrial pipelines and underground storage tanks are prone to leaks that cause severe environmental damage and financial losses when detected late.',
        solution: 'Developed an AI-powered monitoring system combining FFT-based signal processing and ML anomaly detection on sensor streams.',
        methodology: 'Implemented in Python using Pandas, NumPy, Scikit-learn, and Matplotlib with signal frequency decomposition, feature engineering, and validation metrics.',
        results: [
          'FFT-based signal analysis pipeline for identifying abnormal leakage signatures',
          'Anomaly detection and validation workflow on simulated sensor telemetry',
          '94% classification accuracy achieved in controlled prototype evaluation',
          'Diagnostic visualizations for industrial monitoring teams'
        ],
        futureImprovements: ['IoT edge telemetry streaming', 'Real-time alert webhooks', 'Multi-sensor fusion models', 'Cloud monitoring dashboard']
      }
    },
    {
      title: 'Intra-Vehicle Security IDS',
      description: 'Automotive cybersecurity classifier guarding internal CAN networks against denial-of-service floods and spoofed frame injection.',
      tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
      category: 'Security',
      features: [
        'ML-based security model protecting intra-vehicle CAN protocol communications',
        'Intrusion Detection System identifying abnormal and malicious frame patterns',
        'Evaluated CAN bus telemetry against simulated DoS & frame-injection attacks'
      ],
      impact: 'Enhancing automotive network cybersecurity',
      duration: 'Nov 2024 – Dec 2024',
      demo: '#',
      github: 'https://github.com/kjeevankumar?tab=repositories',
      image: './projects/can-bus-ids.svg',
      hasDemo: false,
      metrics: { accuracy: 'CAN Protocol IDS', type: 'Intrusion ML' },
      caseStudy: {
        problem: 'Modern vehicles rely on CAN bus for internal communication, making them vulnerable to cyber attacks like DoS and frame spoofing.',
        solution: 'Developed an ML-based intrusion detection system to detect abnormal and malicious message patterns in vehicle networks.',
        methodology: 'Used Python with Scikit-learn for model development, analyzing CAN bus data patterns to identify anomalies in intra-vehicle communications.',
        results: ['97% detection accuracy in offline CAN telemetry test evaluation', 'Automated threat classification across normal vs. injected frames', 'Low false-positive screening pipeline', 'CAN protocol security analysis'],
        futureImprovements: ['Deep learning sequence modeling', 'Real-time vehicle gateway testing', 'Multi-attack classification', 'Edge inference optimization']
      }
    },
    {
      title: 'Currency Recognition & Classification',
      description: 'Automated banknote identification utility built to assist accessibility workflows where manual counting is slow or error-prone.',
      tech: ['Python', 'OpenCV', 'Scikit-learn', 'Image Processing'],
      category: 'AI/ML',
      features: [
        'CV-based currency recognition pipeline for denomination classification',
        'OpenCV preprocessing: grayscale, edge detection, contour detection & segmentation',
        'Feature extraction and Scikit-learn classifier evaluation on test samples'
      ],
      impact: 'Automating currency identification for accessibility',
      duration: '2024',
      demo: '#',
      github: 'https://github.com/kjeevankumar?tab=repositories',
      image: './currency-recognition.png',
      hasDemo: false,
      metrics: { accuracy: 'OpenCV + ML', type: 'Computer Vision' },
      caseStudy: {
        problem: 'Manual currency identification can be slow and error-prone, especially for visually impaired individuals.',
        solution: 'Developed a computer vision-based system using OpenCV and ML to automatically classify currency denominations.',
        methodology: 'Implemented grayscale conversion, edge detection, contour detection, and segmentation using OpenCV alongside Scikit-learn classifiers.',
        results: ['End-to-end OpenCV preprocessing & contour segmentation pipeline', '92% classification rate on test evaluation samples', 'Accessible denomination lookup workflow'],
        futureImprovements: ['CNN-based mobile inference', 'Multi-currency support', 'Real-time camera stream classification']
      }
    }
  ];

  const filters = ['All', 'Agentic AI', 'Voice AI', 'AI/ML', 'Security'];

  const filteredProjects = projects.filter(p => {
    const matchesFilter = activeFilter === 'All' || p.category === activeFilter;
    const matchesSearch = searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section id="projects" data-animate className="section-container bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <div className={`text-center mb-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="section-badge">Projects</span>
          <h2 className="section-title">Systems I&apos;ve Built</h2>
          <p className="section-subtitle">
            Production-oriented AI agents, real-time voice systems, RAG platforms, and machine learning projects
          </p>
        </div>

        {/* Search + Filters */}
        <div className={`flex flex-col sm:flex-row items-center gap-4 mb-12 transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative w-full sm:w-auto sm:flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-secondary/50 border border-border/50 rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:bg-background transition-all duration-300"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 sm:gap-2 justify-center">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 ${activeFilter === filter
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:scale-105'
                  }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-5 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="group relative card-interactive rounded-3xl overflow-hidden h-full flex flex-col">
                  {/* Image - clickable for both desktop and mobile tap */}
                  <div
                    onClick={() => project.caseStudy && setSelectedProject(project)}
                    className={`relative h-48 sm:h-56 overflow-hidden bg-secondary/30 ${project.caseStudy ? 'cursor-pointer' : ''}`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-card/90 backdrop-blur-sm text-xs font-bold text-primary rounded-lg">
                        {project.category}
                      </span>
                    </div>

                    {project.metrics && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-bold rounded-lg flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" />
                          {project.metrics.accuracy}
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                      {project.hasDemo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:bg-primary/90 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                      {project.caseStudy && (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-card/95 backdrop-blur-sm text-foreground rounded-xl text-sm font-semibold hover:bg-card transition-colors"
                        >
                          <Eye className="w-4 h-4 text-primary" />
                          Inspect Architecture
                        </button>
                      )}
                    </div>
                  </div>

                  <CardContent className="p-4 sm:p-6 space-y-4 flex-1 flex flex-col">
                    <div className="space-y-1.5 sm:space-y-2">
                      <h3 className="text-lg sm:text-xl font-bold text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                    </div>

                    <ul className="space-y-1.5 flex-1">
                      {project.features.slice(0, 2).map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 sm:mt-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-border/40">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 3).map((tech, techIndex) => (
                          <span key={techIndex} className="text-[11px] sm:text-xs px-2.5 py-1 rounded-lg bg-secondary font-medium text-secondary-foreground">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-muted-foreground hover:text-foreground rounded-lg font-semibold px-2.5 h-8 sm:h-9 text-xs sm:text-sm"
                          >
                            <Github className="w-4 h-4 mr-1" />
                            {project.github.includes('?tab=') ? 'GitHub' : 'Code'}
                          </Button>
                        </a>
                        {project.caseStudy && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-primary hover:text-primary hover:bg-primary/10 rounded-lg font-semibold px-2.5 h-8 sm:h-9 text-xs sm:text-sm"
                            onClick={() => setSelectedProject(project)}
                          >
                            <FileText className="w-4 h-4 mr-1" />
                            Case Study
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground py-12"
          >
            No projects found matching "{searchQuery}"
          </motion.p>
        )}

        {/* View All */}
        <div className={`text-center mt-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="https://github.com/kjeevankumar?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="rounded-2xl px-8 h-12 font-semibold group hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
              View All Repositories on GitHub
              <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </div>
      </div>

      <CaseStudyModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;

