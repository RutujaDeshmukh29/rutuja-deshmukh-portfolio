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
  accent: "violet" | "indigo" | "cyan";
  badgeClass: string;
  textClass: string;
  segmentClass: string;
  segmentGlow: string;
  items: TechItem[];
}[] = [
  {
    title: "AI / ML Core",
    accent: "violet",
    badgeClass: "bg-[#8957FF]/12 border-[#8957FF]/30 text-[#A98BFF]",
    textClass: "text-[#A98BFF]",
    segmentClass: "bg-[#8957FF]",
    segmentGlow: "0 0 8px rgba(137,87,255,0.65)",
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
    accent: "indigo",
    badgeClass: "bg-[#6555E8]/12 border-[#6555E8]/35 text-[#8E82FF]",
    textClass: "text-[#8E82FF]",
    segmentClass: "bg-[#6555E8]",
    segmentGlow: "0 0 8px rgba(101,85,232,0.65)",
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
    accent: "cyan",
    badgeClass: "bg-[#39BDF8]/10 border-[#39BDF8]/30 text-[#39BDF8]",
    textClass: "text-[#39BDF8]",
    segmentClass: "bg-[#39BDF8]",
    segmentGlow: "0 0 8px rgba(57,189,248,0.6)",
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
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#6555E8]/25 to-transparent pointer-events-none"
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
          <p className="font-body text-[#A5A2B5] max-w-2xl mx-auto">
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
                        className="group/item flex items-center justify-between py-2.5 px-3 rounded-xl bg-[#070711]/55 border border-[rgba(150,125,255,0.12)] hover:border-[#8957FF]/40 hover:bg-[#8957FF]/[0.06] transition-all duration-200"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-base transition-transform duration-200 group-hover/item:scale-110">
                            {emoji}
                          </span>
                          <span className="font-body text-sm font-medium text-[#F5F4FA] truncate">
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
              className="glass-surface px-4 py-1.5 rounded-full font-mono text-xs text-[#A5A2B5] hover:text-[#F5F4FA] hover:border-[#8957FF]/45 hover:shadow-[0_0_16px_-4px_rgba(137,87,255,0.4)] transition-all duration-200 cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
