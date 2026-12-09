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
  Medal,
} from "lucide-react";
import TiltCard from "./ui/TiltCard";

const featuredAchievement = {
  icon: Medal,
  title: "AI-Thon 2.0 — Top 100 Finalist",
  subtitle: "National-Level Hackathon · 800+ Competing Teams",
  desc: "Participated in AI-Thon 2.0, a national-level hackathon, where our team was selected among the Top 100 teams out of 800+ participating teams and presented AdaptEd AI.",
  tag: "🏅 Top 100 / 800+ Teams",
  color: "sky" as const,
  link: "https://adaptive-ai-seven.vercel.app/",
  linkLabel: "Explore AdaptEd AI",
  accent: "from-[#F8FAFC] via-[#7DD3FC] to-[#38BDF8]",
};

const achievements = [
  {
    icon: Trophy,
    title: "IET Expo 2026",
    subtitle: "National-Level Technical Exhibition",
    desc: "Presented AgroBot at IET Expo 2026, a prestigious national-level technical innovation and project exhibition.",
    tag: "🏆 National Stage",
    color: "sky" as const,
    accent: "from-[#E2E8F0] via-[#7DD3FC] to-[#38BDF8]",
  },
  {
    icon: BookOpen,
    title: "Research Publication – IJARCCE",
    subtitle: "International Journal Publication",
    desc: "Published 'AgroBot — AI-Powered Autonomous Grass Mower' in the International Journal of Advanced Research in Computer and Communication Engineering.",
    tag: "📄 Published Research",
    color: "ice" as const,
    link: "https://ijarcce.com/papers/agrobot-ai-powered-smart-robotic-lawn-mower/",
    linkLabel: "Read Paper",
    accent: "from-[#BAE6FD] via-[#38BDF8] to-[#0284C7]",
  },
  {
    icon: Star,
    title: "89.76% – Diploma AIML",
    subtitle: "K. K. Wagh Polytechnic",
    desc: "Achieved 89.76% in the Diploma in Artificial Intelligence and Machine Learning — top performance in core AI subjects.",
    tag: "🎓 Academic Excellence",
    color: "silver" as const,
    accent: "from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8]",
  },
  {
    icon: Cpu,
    title: "AI Engineering Projects",
    subtitle: "Production-Grade Applications",
    desc: "Built and deployed AI applications involving RAG workflows, conversational AI, vector databases, multi-agent systems, and intelligent automation.",
    tag: "🚀 Production AI",
    color: "sky" as const,
    accent: "from-[#E2E8F0] via-[#7DD3FC] to-[#38BDF8]",
  },
  {
    icon: Award,
    title: "92.80% – SSC Examination",
    subtitle: "Shree Ram Vidhyalaya, Nashik",
    desc: "Secured 92.80% in the Secondary School Certificate examination, demonstrating strong foundational academic performance.",
    tag: "📊 Academic Record",
    color: "silver" as const,
    accent: "from-[#F8FAFC] via-[#CBD5E1] to-[#94A3B8]",
  },
  {
    icon: Sparkles,
    title: "Live AI Deployment",
    subtitle: "Streamlit Cloud",
    desc: "Deployed the AI Learning Companion publicly on Streamlit Cloud — a fully functional RAG-powered study assistant accessible to users worldwide.",
    tag: "🌐 Live Product",
    color: "ice" as const,
    link: "https://ai-learning-companion-study-assistanti.streamlit.app/",
    linkLabel: "Try It Live",
    accent: "from-[#BAE6FD] via-[#38BDF8] to-[#0284C7]",
  },
];

const colorMap = {
  sky: {
    text: "text-[#38BDF8]",
    border: "border-[#38BDF8]/30",
    bg: "bg-[#38BDF8]/10",
  },
  silver: {
    text: "text-[#E2E8F0]",
    border: "border-[#CBD5E1]/30",
    bg: "bg-[#CBD5E1]/10",
  },
  ice: {
    text: "text-[#7DD3FC]",
    border: "border-[#7DD3FC]/30",
    bg: "bg-[#7DD3FC]/10",
  },
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#CBD5E1]/25 to-transparent pointer-events-none"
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
          <p className="font-body text-[#94A3B8] max-w-2xl mx-auto">
            From national-level technical exhibitions to research publications — here&apos;s
            what I&apos;ve accomplished while building in AI.
          </p>
        </motion.div>

        {/* Featured National Hackathon Card */}
        {(() => {
          const Icon = featuredAchievement.icon;
          const c = colorMap[featuredAchievement.color];
          return (
            <TiltCard
              glowColor={featuredAchievement.color}
              tiltMax={2.5}
              className="p-6 sm:p-7 mb-5 group border-[rgba(56,189,248,0.34)] shadow-[0_18px_48px_-20px_rgba(56,189,248,0.25)]"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${featuredAchievement.accent} flex items-center justify-center flex-shrink-0 shadow-[0_0_24px_-4px_rgba(56,189,248,0.55)] transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={22} className="text-[#050608]" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <span
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${c.bg} ${c.border} ${c.text}`}
                      >
                        {featuredAchievement.tag}
                      </span>
                      <span className={`font-mono text-xs ${c.text}`}>
                        {featuredAchievement.subtitle}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-[#F8FAFC] text-xl mb-1.5 leading-snug">
                      {featuredAchievement.title}
                    </h3>
                    <p className="font-body text-sm text-[#94A3B8] leading-relaxed max-w-3xl">
                      {featuredAchievement.desc}
                    </p>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <a
                    href={featuredAchievement.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 text-xs font-mono px-4 py-2 rounded-full border ${c.bg} ${c.border} ${c.text} hover:border-[#38BDF8]/60 transition-colors`}
                  >
                    {featuredAchievement.linkLabel}
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </TiltCard>
          );
        })()}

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
                        className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center shadow-[0_0_20px_-4px_rgba(56,189,248,0.45)] transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon size={20} className="text-[#050608]" />
                      </div>
                      <span
                        className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${c.bg} ${c.border} ${c.text}`}
                      >
                        {tag}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-[#F8FAFC] text-lg mb-1 leading-snug">
                      {title}
                    </h3>
                    <p className={`font-mono text-xs ${c.text} mb-3`}>{subtitle}</p>
                    <p className="font-body text-sm text-[#94A3B8] leading-relaxed mb-4">
                      {desc}
                    </p>
                  </div>

                  {link && (
                    <div className="pt-3 border-t border-[rgba(203,213,225,0.14)]">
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
