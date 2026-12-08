"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Layers,
  Workflow,
  Database,
  BookOpen,
  Code2,
  Zap,
  Globe,
  GraduationCap,
  MapPin,
} from "lucide-react";
import TiltCard from "./ui/TiltCard";

const specializations = [
  {
    icon: Bot,
    label: "Generative AI",
    desc: "LLM-powered applications & conversational AI systems",
    accent: "sky" as const,
    iconColor: "text-[#38BDF8]",
  },
  {
    icon: Layers,
    label: "RAG Pipelines",
    desc: "Hybrid retrieval systems with semantic search & ChromaDB",
    accent: "silver" as const,
    iconColor: "text-[#E2E8F0]",
  },
  {
    icon: Workflow,
    label: "Multi-Agent Systems",
    desc: "LangGraph workflows with collaborative AI agents",
    accent: "ice" as const,
    iconColor: "text-[#7DD3FC]",
  },
  {
    icon: Database,
    label: "Vector Databases",
    desc: "Semantic embeddings & contextual memory systems",
    accent: "sky" as const,
    iconColor: "text-[#38BDF8]",
  },
];

const stats = [
  { value: "6+", label: "Projects Built", icon: Zap, accent: "sky" as const },
  { value: "15+", label: "Tech Stack Tools", icon: Code2, accent: "silver" as const },
  { value: "89.76%", label: "AIML Diploma Score", icon: BookOpen, accent: "ice" as const },
  { value: "1", label: "Research Publication", icon: Globe, accent: "sky" as const },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#CBD5E1]/25 to-transparent pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center lg:text-left mb-12"
        >
          <p className="section-eyebrow mb-3">About Me</p>
          <h2 className="section-title">
            Building AI Systems{" "}
            <span className="text-gradient-accent">That Actually Work</span>
          </h2>
        </motion.div>

        {/* Core Bento Row: Narrative Card (7 cols) + 2x2 Metrics Grid (5 cols) */}
        <div className="grid lg:grid-cols-12 gap-5 mb-6 items-stretch">
          <TiltCard
            glowColor="sky"
            tiltMax={2.5}
            className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between border-[rgba(203,213,225,0.22)]"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#CBD5E1]/10 border border-[#CBD5E1]/25 font-mono text-xs text-[#E2E8F0]">
                  <MapPin size={12} className="text-[#38BDF8]" />
                  Nashik, India
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 font-mono text-xs text-[#38BDF8]">
                  <GraduationCap size={12} />
                  B.E. AI &amp; DS ’29
                </span>
              </div>

              <p className="font-body text-[#94A3B8] text-base sm:text-lg leading-[1.8] mb-6">
                I&apos;m Rutuja — an aspiring AI Engineer from Nashik, India. After
                completing a 3-year Diploma in AI &amp; ML with{" "}
                <span className="text-[#F8FAFC] font-semibold">89.76%</span>, I am now
                pursuing a{" "}
                <span className="text-[#F8FAFC] font-semibold">
                  B.E. in Artificial Intelligence &amp; Data Science
                </span>{" "}
                at MET Institute of Engineering, Bhujbal Knowledge City, Nashik
                (expected June 2029). I specialize in architecting intelligent systems
                that combine{" "}
                <span className="text-[#38BDF8] font-medium">RAG pipelines</span>,{" "}
                <span className="text-[#E2E8F0] font-medium">multi-agent orchestration</span>,
                and{" "}
                <span className="text-[#7DD3FC] font-medium">LangGraph workflows</span> into
                production-quality applications. I don&apos;t just learn AI — I build with it.
              </p>
            </div>

            <div className="pt-5 border-t border-[rgba(203,213,225,0.14)] grid sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#050608]/75 border border-[rgba(203,213,225,0.14)] px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#38BDF8] mb-1">
                  Foundation Completed
                </div>
                <div className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Diploma in AI &amp; ML · 89.76%
                </div>
              </div>
              <div className="rounded-xl bg-[#050608]/75 border border-[rgba(203,213,225,0.14)] px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#CBD5E1] mb-1">
                  Currently Pursuing
                </div>
                <div className="font-display text-sm font-semibold text-[#F8FAFC]">
                  B.E. AI &amp; DS · MET Nashik (2029)
                </div>
              </div>
            </div>
          </TiltCard>

          {/* 2x2 Key Metrics Bento */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map(({ value, label, icon: Icon, accent }, i) => (
              <TiltCard
                key={label}
                glowColor={accent}
                delay={i * 0.06}
                className="p-6 flex flex-col justify-between group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#38BDF8]/10 border border-[rgba(203,213,225,0.2)] flex items-center justify-center mb-4 group-hover:border-[#38BDF8]/50 transition-colors">
                  <Icon
                    size={18}
                    className="text-[#38BDF8] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div>
                  <div className="font-display text-3xl sm:text-4xl font-bold text-gradient-accent mb-1">
                    {value}
                  </div>
                  <div className="font-mono text-xs text-[#94A3B8] leading-snug">
                    {label}
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Bottom Row: 4 Core Specializations */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {specializations.map(({ icon: Icon, label, desc, accent, iconColor }, i) => (
            <TiltCard key={label} glowColor={accent} delay={i * 0.06} className="p-6 group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#38BDF8]/10 border border-[rgba(203,213,225,0.2)] flex items-center justify-center group-hover:border-[#38BDF8]/50 transition-colors">
                  <Icon
                    size={20}
                    className={`${iconColor} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                  />
                </div>
                <span className="font-mono text-[11px] text-[#94A3B8]/70">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display font-semibold text-[#F8FAFC] text-base mb-2">
                {label}
              </h3>
              <p className="font-body text-[#94A3B8] text-sm leading-relaxed">
                {desc}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
