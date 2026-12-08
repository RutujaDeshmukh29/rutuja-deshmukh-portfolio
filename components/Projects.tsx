"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  ExternalLink,
  X,
  Bot,
  BookOpen,
  Cpu,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Leaf,
  BrainCircuit,
} from "lucide-react";
import TiltCard from "./ui/TiltCard";
import Magnetic from "./ui/Magnetic";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDesc: string;
  tech: string[];
  features: string[];
  github?: string;
  demo?: string;
  icon: React.ElementType;
  badge?: string;
  accentColor: "violet" | "indigo" | "cyan";
}

const projects: Project[] = [
  {
    id: "workspace",
    title: "AI Multi-Agent Research & Engineering Workspace",
    subtitle: "Flagship Project",
    description:
      "A collaborative AI workspace where 6 specialized agents work together to research, plan, build, and solve complex technical problems using a production-ready LangGraph state machine.",
    longDesc:
      "An ambitious multi-agent system designed as a full-stack AI SaaS product. It orchestrates 6 specialized agents (Router, Research, Code, Plan, Critique, and Memory) using LangGraph. The system features real-time Server-Sent Events (SSE) streaming for agent actions and maintains persistent state and memory using Supabase (PostgreSQL + pgvector).",
    tech: ["Next.js", "FastAPI", "LangGraph", "Supabase", "pgvector", "Groq API"],
    features: [
      "6 specialized AI agents orchestrated with LangGraph",
      "Real-time Server-Sent Events (SSE) streaming for agent actions",
      "Contextual memory with Supabase PostgreSQL + pgvector",
      "Intelligent routing & workflow orchestration state machine",
      "Research workflows with semantic retrieval",
      "Modern SaaS-style frontend with Next.js",
    ],
    github: "https://github.com/RutujaDeshmukh29/AI-Multi-Agent-Research-Engineering-Workspace.git",
    demo: "https://ai-multi-agent-workspace.vercel.app/",
    icon: Bot,
    badge: "🏆 Flagship",
    accentColor: "violet",
  },
  {
    id: "adapted-ai",
    title: "AdaptEd AI",
    subtitle: "Full-Stack AI & Adaptive EdTech Platform",
    description:
      "An AI-powered adaptive learning platform that replaces one-size-fits-all education with a dynamic learner model that continuously tracks topic mastery, calibrates question difficulty in real time, and personalizes study paths based on individual student performance.",
    longDesc:
      "Traditional educational software delivers fixed, static study plans that ignore differences in student pacing, prior knowledge, and learning gaps. AdaptEd AI solves this by implementing a closed-loop Learn → Measure → Adapt → Improve architecture driven by an active mathematical learner model.\n\nThe platform integrates a private, local Retrieval-Augmented Generation (RAG) pipeline allowing students to upload syllabuses and textbooks for grounded, citation-backed tutoring across 6 pedagogical personas (including Socratic Guide, Exam/Viva Prep, and Code-First Mentor). Using an Exponential Moving Average (EMA) algorithm, it continuously recalculates student topic mastery and cognitive caliber to dynamically unlock prerequisite roadmap nodes, prescribe explainable Next Best Learning Actions (NBLA), and formulate targeted Python coding challenges for weak topics. Additionally, it features an interactive Vector Diagram Studio and a dedicated Parent Observer Portal with real-time study telemetry and non-repeating sync keys that keep student learning workspaces strictly secure.",
    tech: ["Next.js 16", "TypeScript", "FastAPI", "Gemini AI", "ChromaDB", "PostgreSQL"],
    features: [
      "Dynamic Learner Modeling & EMA Mastery prescribing data-backed Next Best Learning Actions",
      "Privacy-First Local RAG & Document Intelligence with exact page number citations",
      "Adaptive AI Tutor with 6 Pedagogical Personas including voice recognition and audio narration",
      "Weak-Topic Coding Lab & Real-Time AI Reviewer analyzing Big-O time/space complexity",
      "Vector Diagram Studio & Visualizer with live Mermaid syntax editing and SVG exports",
      "Dual-Factor Parent Observer Portal with real-time study telemetry and zero access to student tests",
    ],
    github: "https://github.com/RutujaDeshmukh29/Adaptive-AI",
    icon: BrainCircuit,
    badge: "🧠 Adaptive EdTech AI",
    accentColor: "indigo",
  },
  {
    id: "signaliq",
    title: "SignalIQ",
    subtitle: "AI-Powered Market & Competitive Intelligence Dashboard",
    description:
      "A strategic dashboard that collects trending market signals, scores them by velocity, and surfaces ranked insights with AI-generated action steps so you know what's moving before your competitors do.",
    longDesc:
      "SignalIQ was built to solve the data overload problem for founders and strategists. Instead of spending hours reading generic news feeds, SignalIQ uses a custom recommendation engine to scan public sources and score signals based on recency, velocity, and relevance to your specific industry. It features a transparent weighting system that learns from your feedback, a 3D-reactive user interface with ambient glows, dynamic Recharts velocity tracking, and an automated Competitor Radar to track rival brand mentions in real-time.",
    tech: ["React", "Vite", "React Router", "Recharts", "CSS", "LocalStorage"],
    features: [
      "Personalized Intelligence Feed",
      "Competitor Radar tracking threats/opportunities",
      "Interactive 7-day trend velocity visualization",
      "Transparent Recommendation Engine with feedback loops",
      "AI Daily Digest executive summaries",
      "Premium Reactive UI with 3D tilting and glassmorphism",
    ],
    github: "https://github.com/RutujaDeshmukh29/SignalIQ.git",
    demo: "https://signaliq-ai.vercel.app/",
    icon: TrendingUp,
    badge: "🚀 Live Demo",
    accentColor: "cyan",
  },
  {
    id: "learning",
    title: "AI Learning Companion",
    subtitle: "RAG-Powered Study Platform",
    description:
      "An intelligent study platform that turns your PDFs into interactive learning experiences using RAG, semantic search, and adaptive AI.",
    longDesc:
      "Built and deployed an AI-powered learning platform that processes PDFs into a vector knowledge base. Users can chat with their documents, get AI-generated summaries, quizzes, coding challenges, and personalized roadmaps. The hybrid RAG pipeline delivers contextually accurate responses with ChromaDB.",
    tech: ["Python", "Streamlit", "ChromaDB", "Sentence Transformers", "Groq API", "RAG"],
    features: [
      "PDF chat with semantic search & RAG",
      "90%+ retrieval accuracy on custom study PDFs",
      "AI summaries, quizzes & coding challenges",
      "Personalized learning roadmaps",
      "5 adaptive learning modes",
      "Voice interaction & analytics dashboard",
    ],
    github: "https://github.com/RutujaDeshmukh29/AI-Learning-Companion-Study-Assistant",
    demo: "https://ai-learning-companion-study-assistanti.streamlit.app/",
    icon: BookOpen,
    badge: "🚀 Live Demo",
    accentColor: "violet",
  },
  {
    id: "ecocart",
    title: "EcoCart",
    subtitle: "Full-Stack E-Commerce & Plastic Offset Platform",
    description:
      "A modern, eco-conscious e-commerce web application featuring nature-infused glassmorphism aesthetics, floating leaf micro-animations, real-time plastic offset tracking, and printable order certificates.",
    longDesc:
      "EcoCart is a full-stack sustainable e-commerce platform built to promote eco-friendly consumer habits while quantifying environmental impact in real time. Built with Django 5 and Django REST Framework, the platform delivers a cohesive zero-waste shopping experience across 14 custom-designed UI pages. It incorporates a custom nature glassmorphism design system with CSS particle physics, a persistent localStorage cart manager, real-time promo discount engine, resilient multi-step checkout with payment simulation fallbacks, and printable order certificate generation.",
    tech: [
      "Python",
      "Django 5",
      "Django REST Framework",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "WhiteNoise",
      "Vercel Serverless",
      "SQLite",
    ],
    features: [
      "Nature Glassmorphism Design System with CSS floating leaf particle animations",
      "Real-time product-level plastic saved metrics (plastic_saved_kg)",
      "Persistent client-side localStorage shopping cart and promo discount engine",
      "Resilient multi-step checkout pipeline with automated printable order certificates",
      "Custom user management supporting profile picture uploads and SVG avatar fallbacks",
      "Serverless deployment on Vercel with WhiteNoise static asset delivery",
    ],
    github: "https://github.com/RutujaDeshmukh29/EcoCart",
    demo: "https://ecocart-ecom-website.vercel.app/",
    icon: Leaf,
    badge: "🚀 Live Demo",
    accentColor: "indigo",
  },
  {
    id: "agrobot",
    title: "AgroBot — AI Autonomous Mower",
    subtitle: "IoT + AI + Research Publication",
    description:
      "An AI-powered autonomous mowing system with Raspberry Pi integration, real-time Android monitoring, and intelligent workflow automation.",
    longDesc:
      "Developed a complete autonomous agricultural system combining AI algorithms, Raspberry Pi hardware, and Android mobile control. The system features real-time mission control, intelligent path planning, and automated workflows. This project was presented at IET Expo 2026 and published in IJARCCE.",
    tech: ["Python", "Raspberry Pi", "Node.js", "Android Studio", "Java", "IoT"],
    features: [
      "Autonomous navigation & path planning",
      "Real-time Android monitoring app",
      "Raspberry Pi + Node.js communication",
      "Mission control & remote operation",
      "Research published in IJARCCE",
      "Presented at IET Expo 2026",
    ],
    github: "https://github.com/RutujaDeshmukh29/AI-Powered-Smart-Robotic-Lawn-Mower",
    demo: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
    icon: Cpu,
    badge: "📄 Published",
    accentColor: "cyan",
  },
];

const accentMap: Record<
  Project["accentColor"],
  {
    text: string;
    border: string;
    bg: string;
    panelGrad: string;
    iconBg: string;
  }
> = {
  violet: {
    text: "text-[#A98BFF]",
    border: "border-[#8957FF]/30",
    bg: "bg-[#8957FF]/10",
    panelGrad: "from-[#8957FF]/22 via-[#6555E8]/12 to-[#0C0B19]",
    iconBg: "from-[#8957FF] to-[#6555E8]",
  },
  indigo: {
    text: "text-[#8E82FF]",
    border: "border-[#6555E8]/35",
    bg: "bg-[#6555E8]/12",
    panelGrad: "from-[#6555E8]/24 via-[#8957FF]/10 to-[#0C0B19]",
    iconBg: "from-[#6555E8] to-[#8957FF]",
  },
  cyan: {
    text: "text-[#39BDF8]",
    border: "border-[#39BDF8]/30",
    bg: "bg-[#39BDF8]/10",
    panelGrad: "from-[#39BDF8]/18 via-[#6555E8]/12 to-[#0C0B19]",
    iconBg: "from-[#39BDF8] to-[#6555E8]",
  },
};

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const c = accentMap[project.accentColor];
  const Icon = project.icon;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#070711]/80 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 18 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative glass rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[rgba(150,125,255,0.28)] shadow-[0_24px_80px_-12px_rgba(137,87,255,0.35)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 p-2 rounded-full glass-surface text-[#A5A2B5] hover:text-[#F5F4FA] hover:border-[#8957FF]/50 transition-colors"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-4 mb-6 pr-8">
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.iconBg} flex items-center justify-center flex-shrink-0 shadow-[0_0_24px_-4px_rgba(137,87,255,0.55)]`}
          >
            <Icon size={26} className="text-[#F5F4FA]" />
          </div>
          <div>
            {project.badge && (
              <div className={`text-xs font-mono ${c.text} mb-1`}>
                {project.badge}
              </div>
            )}
            <h3
              id="project-modal-title"
              className="font-display text-xl font-bold text-[#F5F4FA] leading-tight"
            >
              {project.title}
            </h3>
          </div>
        </div>

        <p className="font-body text-[#A5A2B5] leading-relaxed mb-6 whitespace-pre-line">
          {project.longDesc}
        </p>

        <div className="mb-6">
          <h4 className="font-mono font-semibold text-[#F5F4FA] mb-3 text-xs uppercase tracking-wider">
            Key Features
          </h4>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {project.features.map((f) => (
              <div key={f} className="flex items-start gap-2">
                <ChevronRight size={14} className={`${c.text} mt-0.5 flex-shrink-0`} />
                <span className="font-body text-sm text-[#A5A2B5]">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-7">
          <h4 className="font-mono font-semibold text-[#F5F4FA] mb-3 text-xs uppercase tracking-wider">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className={`px-3 py-1 rounded-full text-xs font-mono border ${c.bg} ${c.border} ${c.text}`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost flex items-center gap-2 flex-1 justify-center text-sm py-2.5"
            >
              <Github size={16} />
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-2 flex-1 justify-center text-sm py-2.5"
            >
              <ExternalLink size={16} />
              {project.id === "agrobot" ? "View Paper" : "Live Demo"}
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const flagship = projects[0];
  const restProjects = projects.slice(1);

  return (
    <section id="projects" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8957FF]/25 to-transparent pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow mb-3">Featured Projects</p>
          <h2 className="section-title mb-4">
            AI Systems I&apos;ve <span className="text-gradient-accent">Built</span>
          </h2>
          <p className="font-body text-[#A5A2B5] max-w-2xl mx-auto">
            Real-world AI applications demonstrating production-grade architecture
            and engineering depth.
          </p>
        </motion.div>

        {/* Flagship featured card */}
        {(() => {
          const c = accentMap[flagship.accentColor];
          const Icon = flagship.icon;
          return (
            <TiltCard
              glowColor={flagship.accentColor}
              tiltMax={2.5}
              className="mb-6 rounded-3xl border-[rgba(137,87,255,0.34)] shadow-[0_20px_60px_-20px_rgba(137,87,255,0.3)] group"
            >
              <div className="grid md:grid-cols-5">
                {/* Left visual panel */}
                <div
                  className={`md:col-span-2 relative bg-gradient-to-br ${c.panelGrad} p-7 sm:p-8 flex flex-col justify-between min-h-[240px] border-b md:border-b-0 md:border-r border-[rgba(150,125,255,0.16)] overflow-hidden`}
                >
                  <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-35 pointer-events-none" />
                  <div className="relative z-10">
                    {flagship.badge && (
                      <span className="inline-flex items-center gap-1.5 bg-[#8957FF]/20 border border-[#8957FF]/40 text-[#F5F4FA] text-xs font-mono px-3 py-1 rounded-full mb-5">
                        {flagship.badge}
                      </span>
                    )}
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${c.iconBg} flex items-center justify-center mb-4 shadow-[0_0_28px_-4px_rgba(137,87,255,0.7)] transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={28} className="text-[#F5F4FA]" />
                    </div>
                    <div className="font-mono text-[#39BDF8] text-xs uppercase tracking-[0.18em]">
                      {flagship.subtitle}
                    </div>
                  </div>
                  <div className="relative z-10 flex flex-wrap gap-2 mt-6">
                    {flagship.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="bg-[#070711]/70 border border-[rgba(150,125,255,0.2)] text-[#F5F4FA] text-xs px-2.5 py-1 rounded-full font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right content */}
                <div className="md:col-span-3 p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#F5F4FA] mb-3 leading-tight">
                      {flagship.title}
                    </h3>
                    <p className="font-body text-[#A5A2B5] text-sm sm:text-base leading-relaxed mb-5">
                      {flagship.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-2 mb-6">
                      {flagship.features.slice(0, 4).map((f) => (
                        <div key={f} className="flex items-start gap-2">
                          <Sparkles size={12} className="text-[#39BDF8] mt-1 flex-shrink-0" />
                          <span className="font-body text-xs text-[#A5A2B5]">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Magnetic>
                      <button
                        onClick={() => setSelected(flagship)}
                        className="btn-ghost text-sm py-2 px-4 flex items-center gap-1.5"
                      >
                        Details
                        <ChevronRight size={14} className="text-[#8957FF]" />
                      </button>
                    </Magnetic>
                    {flagship.github && (
                      <Magnetic>
                        <a
                          href={flagship.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost text-sm py-2 px-4 flex items-center gap-2"
                        >
                          <Github size={14} />
                          Code
                        </a>
                      </Magnetic>
                    )}
                    {flagship.demo && (
                      <Magnetic>
                        <a
                          href={flagship.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary text-sm py-2 px-5 flex items-center gap-2"
                        >
                          <ExternalLink size={14} />
                          Demo
                        </a>
                      </Magnetic>
                    )}
                  </div>
                </div>
              </div>
            </TiltCard>
          );
        })()}

        {/* Remaining projects grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {restProjects.map((project, i) => {
            const c = accentMap[project.accentColor];
            const Icon = project.icon;
            return (
              <TiltCard
                key={project.id}
                glowColor={project.accentColor}
                delay={i * 0.08}
                className="p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div>
                  {/* Card header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.iconBg} flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_-4px_rgba(137,87,255,0.45)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                      >
                        <Icon size={20} className="text-[#F5F4FA]" />
                      </div>
                      <div>
                        <div className={`font-mono text-[11px] uppercase tracking-wider ${c.text}`}>
                          {project.subtitle}
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#F5F4FA] leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>
                    {project.badge && (
                      <span
                        className={`flex-shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full border ${c.bg} ${c.border} ${c.text}`}
                      >
                        {project.badge}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="font-body text-[#A5A2B5] text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key features */}
                  <div className="grid sm:grid-cols-2 gap-1.5 mb-5">
                    {project.features.slice(0, 4).map((f) => (
                      <div key={f} className="flex items-start gap-1.5">
                        <Sparkles size={11} className={`${c.text} mt-1 flex-shrink-0`} />
                        <span className="font-body text-xs text-[#A5A2B5]/90">{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#070711]/70 border border-[rgba(150,125,255,0.16)] text-[#A5A2B5]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-2.5 pt-4 border-t border-[rgba(150,125,255,0.14)]">
                  <button
                    onClick={() => setSelected(project)}
                    className={`btn-ghost text-xs sm:text-sm py-2 px-3.5 flex items-center gap-1.5 ${c.text}`}
                  >
                    Details
                    <ChevronRight size={14} />
                  </button>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost text-xs sm:text-sm py-2 px-3.5 flex items-center gap-1.5"
                    >
                      <Github size={14} />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs sm:text-sm py-2 px-4 flex items-center gap-1.5 ml-auto"
                    >
                      <ExternalLink size={14} />
                      {project.id === "agrobot" ? "Paper" : "Demo"}
                    </a>
                  )}
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* More projects note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="text-center mt-10"
        >
          <Magnetic>
            <a
              href="https://github.com/RutujaDeshmukh29"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex items-center gap-2 text-sm"
            >
              <Github size={16} className="text-[#8957FF]" />
              View All Projects on GitHub
              <ExternalLink size={14} className="text-[#39BDF8]" />
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
