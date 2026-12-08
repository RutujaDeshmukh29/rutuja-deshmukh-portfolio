"use client";

import { motion } from "framer-motion";
import TiltCard from "./ui/TiltCard";

type SkillLevel = "Advanced" | "Intermediate" | "Foundational";

interface TechItem {
  name: string;
  emoji: string;
  level: SkillLevel;
}

const levelSegments: Record<SkillLevel, number> = {
  Advanced: 3,
  Intermediate: 2,
  Foundational: 1,
};

const techGroups: {
  title: string;
  accent: "sky" | "silver" | "ice";
  badgeClass: string;
  textClass: string;
  segmentClass: string;
  segmentGlow: string;
  items: TechItem[];
}[] = [
  {
    title: "AI / ML Core",
    accent: "sky",
    badgeClass: "bg-[#38BDF8]/12 border-[#38BDF8]/30 text-[#38BDF8]",
    textClass: "text-[#38BDF8]",
    segmentClass: "bg-[#38BDF8]",
    segmentGlow: "0 0 8px rgba(56,189,248,0.65)",
    items: [
      { name: "LangChain", emoji: "🔗", level: "Advanced" },
      { name: "LangGraph", emoji: "🕸️", level: "Advanced" },
      { name: "RAG Pipelines", emoji: "🧠", level: "Advanced" },
      { name: "Prompt Engineering", emoji: "✨", level: "Advanced" },
      { name: "LLM Applications", emoji: "🤖", level: "Advanced" },
      { name: "Groq API", emoji: "⚡", level: "Intermediate" },
    ],
  },
  {
    title: "Backend & Frameworks",
    accent: "silver",
    badgeClass: "bg-[#CBD5E1]/10 border-[#CBD5E1]/30 text-[#E2E8F0]",
    textClass: "text-[#CBD5E1]",
    segmentClass: "bg-[#E2E8F0]",
    segmentGlow: "0 0 8px rgba(226,232,240,0.55)",
    items: [
      { name: "Python", emoji: "🐍", level: "Advanced" },
      { name: "FastAPI", emoji: "🚀", level: "Advanced" },
      { name: "Django", emoji: "🎸", level: "Intermediate" },
      { name: "Streamlit", emoji: "📊", level: "Advanced" },
      { name: "Sentence Transformers", emoji: "🔢", level: "Intermediate" },
      { name: "Hugging Face", emoji: "🤗", level: "Foundational" },
    ],
  },
  {
    title: "Frontend & Databases",
    accent: "ice",
    badgeClass: "bg-[#7DD3FC]/10 border-[#7DD3FC]/30 text-[#7DD3FC]",
    textClass: "text-[#7DD3FC]",
    segmentClass: "bg-[#7DD3FC]",
    segmentGlow: "0 0 8px rgba(125,211,252,0.6)",
    items: [
      { name: "Next.js", emoji: "⬛", level: "Intermediate" },
      { name: "React", emoji: "⚛️", level: "Intermediate" },
      { name: "Tailwind CSS", emoji: "🎨", level: "Advanced" },
      { name: "ChromaDB", emoji: "🗄️", level: "Advanced" },
      { name: "PostgreSQL", emoji: "🐘", level: "Foundational" },
      { name: "Git / GitHub", emoji: "🐙", level: "Advanced" },
    ],
  },
];

const extraTags = [
  "SQL",
  "VS Code",
  "IoT",
  "Android Studio",
  "Raspberry Pi",
  "Node.js",
  "Semantic Search",
  "Vector Embeddings",
  "API Integration",
  "Workflow Orchestration",
];

export default function TechStack() {
  return (
    <section id="stack" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent pointer-events-none"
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
          <p className="section-eyebrow mb-3">Tech Stack</p>
          <h2 className="section-title mb-4">
            Tools I <span className="text-gradient-accent">Build With</span>
          </h2>
          <p className="font-body text-[#94A3B8] max-w-2xl mx-auto">
            My AI engineering toolkit — from LLM orchestration to full-stack deployment.
          </p>
        </motion.div>

        {/* Tech groups */}
        <div className="grid md:grid-cols-3 gap-5">
          {techGroups.map(
            ({ title, accent, badgeClass, textClass, segmentClass, segmentGlow, items }, gi) => (
              <TiltCard key={title} glowColor={accent} delay={gi * 0.1} className="p-6">
                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-medium mb-6 ${badgeClass}`}
                >
                  {title}
                </div>

                <div className="space-y-2.5">
                  {items.map(({ name, emoji, level }, ii) => {
                    const activeSegments = levelSegments[level];
                    return (
                      <motion.div
                        key={name}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: gi * 0.08 + ii * 0.04 }}
                        className="group/item flex items-center justify-between py-2.5 px-3 rounded-xl bg-[#050608]/65 border border-[rgba(203,213,225,0.12)] hover:border-[#38BDF8]/45 hover:bg-[#38BDF8]/[0.05] transition-all duration-200"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-base transition-transform duration-200 group-hover/item:scale-110">
                            {emoji}
                          </span>
                          <span className="font-body text-sm font-medium text-[#F8FAFC] truncate">
                            {name}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5 flex-shrink-0 ml-2">
                          <span className={`font-mono text-[11px] ${textClass}`}>
                            {level}
                          </span>
                          <div
                            className="flex items-center gap-1"
                            aria-label={`${level} proficiency`}
                          >
                            {[1, 2, 3].map((step) => (
                              <span
                                key={step}
                                className={`w-2.5 h-1.5 rounded-full transition-all duration-200 ${
                                  step <= activeSegments ? segmentClass : "bg-white/10"
                                }`}
                                style={
                                  step <= activeSegments
                                    ? { boxShadow: segmentGlow }
                                    : undefined
                                }
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </TiltCard>
            )
          )}
        </div>

        {/* Tag cloud */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {extraTags.map((tag) => (
            <span
              key={tag}
              className="glass-surface px-4 py-1.5 rounded-full font-mono text-xs text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#38BDF8]/45 hover:shadow-[0_0_16px_-4px_rgba(56,189,248,0.4)] transition-all duration-200 cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
