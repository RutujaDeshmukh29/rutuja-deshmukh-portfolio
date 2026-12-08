"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  BookOpen,
  Star,
  Cpu,
  Award,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import TiltCard from "./ui/TiltCard";

const achievements = [
  {
    icon: Trophy,
    title: "IET Expo 2026",
    subtitle: "National-Level Technical Exhibition",
    desc: "Presented AgroBot at IET Expo 2026, a prestigious national-level technical innovation and project exhibition.",
    tag: "🏆 National Stage",
    color: "violet" as const,
    accent: "from-[#8957FF] to-[#6555E8]",
  },
  {
    icon: BookOpen,
    title: "Research Publication – IJARCCE",
    subtitle: "International Journal Publication",
    desc: "Published 'AgroBot — AI-Powered Autonomous Grass Mower' in the International Journal of Advanced Research in Computer and Communication Engineering.",
    tag: "📄 Published Research",
    color: "cyan" as const,
    link: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
    linkLabel: "Read Paper",
    accent: "from-[#39BDF8] to-[#6555E8]",
  },
  {
    icon: Star,
    title: "89.76% – Diploma AIML",
    subtitle: "K. K. Wagh Polytechnic",
    desc: "Achieved 89.76% in the Diploma in Artificial Intelligence and Machine Learning — top performance in core AI subjects.",
    tag: "🎓 Academic Excellence",
    color: "indigo" as const,
    accent: "from-[#6555E8] to-[#8957FF]",
  },
  {
    icon: Cpu,
    title: "AI Engineering Projects",
    subtitle: "Production-Grade Applications",
    desc: "Built and deployed AI applications involving RAG workflows, conversational AI, vector databases, multi-agent systems, and intelligent automation.",
    tag: "🚀 Production AI",
    color: "cyan" as const,
    accent: "from-[#39BDF8] to-[#8957FF]",
  },
  {
    icon: Award,
    title: "92.80% – SSC Examination",
    subtitle: "Shree Ram Vidhyalaya, Nashik",
    desc: "Secured 92.80% in the Secondary School Certificate examination, demonstrating strong foundational academic performance.",
    tag: "📊 Academic Record",
    color: "indigo" as const,
    accent: "from-[#6555E8] to-[#39BDF8]",
  },
  {
    icon: Sparkles,
    title: "Live AI Deployment",
    subtitle: "Streamlit Cloud",
    desc: "Deployed the AI Learning Companion publicly on Streamlit Cloud — a fully functional RAG-powered study assistant accessible to users worldwide.",
    tag: "🌐 Live Product",
    color: "violet" as const,
    link: "https://ai-learning-companion-study-assistanti.streamlit.app/",
    linkLabel: "Try It Live",
    accent: "from-[#8957FF] to-[#39BDF8]",
  },
];

const colorMap = {
  violet: {
    text: "text-[#A98BFF]",
    border: "border-[#8957FF]/30",
    bg: "bg-[#8957FF]/12",
  },
  indigo: {
    text: "text-[#8E82FF]",
    border: "border-[#6555E8]/35",
    bg: "bg-[#6555E8]/12",
  },
  cyan: {
    text: "text-[#39BDF8]",
    border: "border-[#39BDF8]/30",
    bg: "bg-[#39BDF8]/10",
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 overflow-hidden">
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
          <p className="section-eyebrow mb-3">Achievements</p>
          <h2 className="section-title mb-4">
            Milestones &amp; <span className="text-gradient-accent">Recognition</span>
          </h2>
          <p className="font-body text-[#A5A2B5] max-w-2xl mx-auto">
            From national-level technical exhibitions to research publications — here&apos;s
            what I&apos;ve accomplished while building in AI.
          </p>
        </motion.div>

        {/* Achievements grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievements.map(
            ({ icon: Icon, title, subtitle, desc, tag, color, link, linkLabel, accent }, i) => {
              const c = colorMap[color];
              return (
                <TiltCard
                  key={title}
                  glowColor={color}
                  delay={i * 0.06}
                  className="p-6 group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-[0_0_20px_-4px_rgba(137,87,255,0.45)] transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon size={20} className="text-[#F5F4FA]" />
                      </div>
                      <span
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${c.bg} ${c.border} ${c.text}`}
                      >
                        {tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[#F5F4FA] text-lg mb-1 leading-snug">
                      {title}
                    </h3>
                    <p className={`font-mono text-xs ${c.text} mb-3`}>{subtitle}</p>
                    <p className="font-body text-sm text-[#A5A2B5] leading-relaxed mb-4">
                      {desc}
                    </p>
                  </div>

                  {link && (
                    <div className="pt-3 border-t border-[rgba(150,125,255,0.14)]">
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-mono ${c.text} hover:underline`}
                      >
                        {linkLabel}
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  )}
                </TiltCard>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
