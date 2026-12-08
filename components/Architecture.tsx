"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Search,
  Layers,
  Bot,
  Network,
  Workflow,
  GitBranch,
  MemoryStick,
} from "lucide-react";
import TiltCard from "./ui/TiltCard";

const architectures = [
  {
    title: "RAG Pipeline",
    subtitle: "Retrieval-Augmented Generation",
    color: "violet" as const,
    steps: [
      { icon: Database, label: "Document Ingest", desc: "PDFs, text, data sources" },
      { icon: Search, label: "Semantic Search", desc: "Vector embeddings + ChromaDB" },
      { icon: Layers, label: "Context Retrieval", desc: "Top-k semantic chunks" },
      { icon: Bot, label: "LLM Response", desc: "Groq API + context" },
    ],
  },
  {
    title: "Multi-Agent System",
    subtitle: "LangGraph Orchestration",
    color: "indigo" as const,
    steps: [
      { icon: Network, label: "Router Agent", desc: "Intelligent task routing" },
      { icon: Bot, label: "Specialist Agents", desc: "Research, Code, Plan, Critique" },
      { icon: MemoryStick, label: "Memory Manager", desc: "Persistent Supabase state" },
      { icon: Workflow, label: "Output Synthesis", desc: "Unified response delivery" },
    ],
  },
  {
    title: "Semantic Retrieval",
    subtitle: "Vector Search Workflow",
    color: "cyan" as const,
    steps: [
      { icon: Database, label: "Chunk & Embed", desc: "Sentence Transformers" },
      { icon: GitBranch, label: "Hybrid Search", desc: "Dense + sparse retrieval" },
      { icon: Layers, label: "Re-ranking", desc: "Relevance scoring" },
      { icon: Bot, label: "Grounded Answer", desc: "Source-cited response" },
    ],
  },
];

const colorMap = {
  violet: {
    text: "text-[#A98BFF]",
    border: "border-[#8957FF]/25",
    stepBg: "bg-[#070711]/65",
    iconBg: "bg-[#8957FF]/15 border-[#8957FF]/30",
    arrow: "text-[#8957FF]/50",
  },
  indigo: {
    text: "text-[#8E82FF]",
    border: "border-[#6555E8]/30",
    stepBg: "bg-[#070711]/65",
    iconBg: "bg-[#6555E8]/15 border-[#6555E8]/30",
    arrow: "text-[#6555E8]/55",
  },
  cyan: {
    text: "text-[#39BDF8]",
    border: "border-[#39BDF8]/25",
    stepBg: "bg-[#070711]/65",
    iconBg: "bg-[#39BDF8]/12 border-[#39BDF8]/30",
    arrow: "text-[#39BDF8]/50",
  },
};

export default function Architecture() {
  return (
    <section id="architecture" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#39BDF8]/25 to-transparent pointer-events-none"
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
          <p className="section-eyebrow mb-3">AI Architecture</p>
          <h2 className="section-title mb-4">
            Systems I <span className="text-gradient-accent">Design</span>
          </h2>
          <p className="font-body text-[#A5A2B5] max-w-2xl mx-auto">
            A look at the AI architectures powering my projects — from RAG pipelines to
            multi-agent orchestration graphs.
          </p>
        </motion.div>

        {/* Architecture cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {architectures.map(({ title, subtitle, color, steps }, gi) => {
            const c = colorMap[color];
            return (
              <TiltCard key={title} glowColor={color} delay={gi * 0.1} className="p-6">
                <div className="mb-6 flex items-start justify-between gap-3">
                  <div>
                    <div className={`text-[11px] font-mono ${c.text} uppercase tracking-widest mb-1`}>
                      {subtitle}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F5F4FA]">
                      {title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#070711]/70 border border-[rgba(150,125,255,0.18)] text-[#A5A2B5]">
                    0{gi + 1}
                  </span>
                </div>

                {/* Steps with engineering flow connectors */}
                <div className="space-y-1">
                  {steps.map(({ icon: Icon, label, desc }, si) => (
                    <div key={label}>
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: gi * 0.1 + si * 0.06 }}
                        className={`group/node flex items-center gap-3 p-3 rounded-xl ${c.stepBg} border border-[rgba(150,125,255,0.12)] hover:border-[#8957FF]/45 transition-all duration-200`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg border ${c.iconBg} flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover/node:scale-110`}
                        >
                          <Icon size={14} className={c.text} />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display text-xs font-semibold text-[#F5F4FA]">
                            {label}
                          </div>
                          <div className="font-body text-[11px] text-[#A5A2B5] truncate">
                            {desc}
                          </div>
                        </div>
                      </motion.div>
                      {si < steps.length - 1 && (
                        <div className={`flex justify-center my-0.5 ${c.arrow}`}>
                          <ArrowRight size={13} className="rotate-90" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div
                  className={`mt-5 pt-4 border-t ${c.border} flex items-center justify-between`}
                >
                  <span className="font-mono text-xs text-[#A5A2B5]/70">
                    {steps.length} pipeline stages
                  </span>
                  <span className={`text-xs font-mono ${c.text}`}>
                    Production-ready
                  </span>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
