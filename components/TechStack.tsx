"use client";

import { motion } from "framer-motion";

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

const techGroups: { title: string; color: keyof typeof colorMap; items: TechItem[] }[] = [
  {
    title: "AI / ML Core",
    color: "indigo",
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
    color: "purple",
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
    color: "cyan",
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

const colorMap = {
  indigo: {
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    text: "text-indigo-400",
    bar: "bg-indigo-500",
    glow: "rgba(99,102,241,",
    badge: "bg-indigo-500/10 border-indigo-500/20 text-indigo-400",
  },
  purple: {
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    text: "text-purple-400",
    bar: "bg-purple-500",
    glow: "rgba(168,85,247,",
    badge: "bg-purple-500/10 border-purple-500/20 text-purple-400",
  },
  cyan: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    text: "text-cyan-400",
    bar: "bg-cyan-500",
    glow: "rgba(6,182,212,",
    badge: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400",
  },
};

export default function TechStack() {
  return (
    <section id="stack" className="relative py-32 overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-purple-400 text-sm tracking-widest uppercase mb-4">
            Tech Stack
          </p>
          <h2 className="section-title text-white mb-4">
            Tools I <span className="text-gradient">Build With</span>
          </h2>
          <p className="font-body text-zinc-400 max-w-2xl mx-auto">
            My AI engineering toolkit — from LLM orchestration to full-stack deployment.
          </p>
        </motion.div>

        {/* Tech groups */}
        <div className="grid md:grid-cols-3 gap-6">
          {techGroups.map(({ title, color, items }, gi) => {
            const c = colorMap[color];
            return (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: gi * 0.15, duration: 0.6 }}
                className="glass rounded-2xl p-6 glass-hover"
              >
                {/* Group title */}
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-medium mb-6 ${c.badge}`}>
                  {title}
                </div>

                {/* Items */}
                <div className="space-y-3.5">
                  {items.map(({ name, emoji, level }, ii) => {
                    const activeSegments = levelSegments[level];
                    return (
                      <motion.div
                        key={name}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: gi * 0.15 + ii * 0.06 }}
                        className="flex items-center justify-between py-2 px-3 rounded-xl bg-white/[0.02] border border-white/[0.04]"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-base">{emoji}</span>
                          <span className="font-body text-sm font-medium text-zinc-200 truncate">
                            {name}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5 flex-shrink-0 ml-2">
                          <span className={`font-mono text-[11px] ${c.text}`}>
                            {level}
                          </span>
                          <div
                            className="flex items-center gap-1"
                            aria-label={`${level} proficiency`}
                          >
                            {[1, 2, 3].map((step) => (
                              <span
                                key={step}
                                className={`w-2.5 h-1.5 rounded-full transition-colors ${
                                  step <= activeSegments ? c.bar : "bg-white/10"
                                }`}
                                style={
                                  step <= activeSegments
                                    ? { boxShadow: `0 0 6px ${c.glow}0.45)` }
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
              </motion.div>
            );
          })}
        </div>

        {/* Badge cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {[
            "SQL", "VS Code", "IoT", "Android Studio",
            "Raspberry Pi", "Node.js", "Semantic Search", "Vector Embeddings",
            "API Integration", "Workflow Orchestration",
          ].map((tag) => (
            <span
              key={tag}
              className="glass glass-hover px-4 py-1.5 rounded-full font-mono text-xs text-zinc-400 border border-white/5 cursor-default"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
