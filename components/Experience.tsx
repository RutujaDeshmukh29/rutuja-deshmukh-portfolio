"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  GraduationCap,
  Code2,
  Award,
} from "lucide-react";
import TiltCard from "./ui/TiltCard";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  icon: typeof Briefcase;
  color: "sky" | "silver" | "ice";
  responsibilities: string[];
  tech: string[];
  certificate?: string;
}

const experience: ExperienceItem[] = [
  {
    role: "Python & Data Engineering Intern",
    company: "ProWorld Technology Pvt. Ltd.",
    period: "Jun 2025 – Aug 2025",
    location: "Nashik, Maharashtra",
    type: "Internship",
    icon: Briefcase,
    color: "sky",
    responsibilities: [
      "Developed responsive front-end user interface layouts using HTML, CSS, and Django templates to ensure clean, interactive design.",
      "Designed and structured UI interfaces for an AI-Based Energy Monitoring System and the EcoCart E-commerce website.",
      "Integrated frontend templates with Python backend systems and handled basic data flow workflows.",
      "Collaborated in a team-based environment to adopt real-world development workflows, testing, and interface optimization.",
    ],
    tech: ["Python", "Django", "JavaScript", "HTML/CSS", "UI/UX", "Data Flow"],
    certificate: "/certificates/rutuja-deshmukh-proworld-internship.pdf",
  },
];

interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  score?: string;
  status?: string;
  icon: typeof GraduationCap;
  color: "sky" | "silver" | "ice";
}

const education: EducationItem[] = [
  {
    degree: "B.E. – Artificial Intelligence & Data Science",
    institution: "MET Institute of Engineering, Bhujbal Knowledge City, Nashik",
    period: "2026 – Jun 2029 (Expected)",
    location: "Nashik, Maharashtra",
    status: "Pursuing",
    icon: GraduationCap,
    color: "sky",
  },
  {
    degree: "Diploma – Artificial Intelligence & Machine Learning",
    institution: "K. K. Wagh Polytechnic",
    period: "2023 – 2026 (Completed)",
    location: "Nashik, Maharashtra",
    score: "89.76%",
    icon: GraduationCap,
    color: "silver",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Shree Ram Vidhyalaya",
    period: "Completed May 2023",
    location: "Nashik, Maharashtra",
    score: "92.80%",
    icon: GraduationCap,
    color: "ice",
  },
];

const colorMap = {
  sky: {
    text: "text-[#38BDF8]",
    border: "border-[#38BDF8]/30",
    bg: "bg-[#38BDF8]/10",
    dot: "bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.85)]",
  },
  silver: {
    text: "text-[#E2E8F0]",
    border: "border-[#CBD5E1]/30",
    bg: "bg-[#CBD5E1]/10",
    dot: "bg-[#E2E8F0] shadow-[0_0_12px_rgba(226,232,240,0.8)]",
  },
  ice: {
    text: "text-[#7DD3FC]",
    border: "border-[#7DD3FC]/30",
    bg: "bg-[#7DD3FC]/10",
    dot: "bg-[#7DD3FC] shadow-[0_0_12px_rgba(125,211,252,0.85)]",
  },
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 overflow-hidden">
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
          <p className="section-eyebrow mb-3">Journey</p>
          <h2 className="section-title mb-4">
            Experience &amp; <span className="text-gradient-accent">Education</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-12">
          {/* Experience timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-9 h-9 rounded-xl bg-[#38BDF8]/12 border border-[#38BDF8]/30 flex items-center justify-center">
                <Briefcase size={16} className="text-[#38BDF8]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                Work Experience
              </h3>
            </motion.div>

            <div className="relative">
              <div className="absolute left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#38BDF8]/55 via-[#CBD5E1]/25 to-transparent" />

              {experience.map((exp, i) => {
                const c = colorMap[exp.color];
                return (
                  <div key={exp.role} className="relative pl-10 pb-8">
                    <div
                      className={`absolute left-[7px] top-6 w-3.5 h-3.5 rounded-full ${c.dot} ring-4 ring-[#050608]`}
                    />

                    <TiltCard glowColor={exp.color} delay={i * 0.1} className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div>
                          <h4 className="font-display text-xl font-bold text-[#F8FAFC] mb-1">
                            {exp.role}
                          </h4>
                          <p className={`font-body text-base font-medium ${c.text}`}>
                            {exp.company}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-mono ${c.text} ${c.bg} px-3 py-1 rounded-full border ${c.border}`}
                        >
                          {exp.type}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-5 text-xs text-[#94A3B8] font-mono">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} className="text-[#38BDF8]" /> {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#CBD5E1]" /> {exp.location}
                        </span>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {exp.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2.5">
                            <CheckCircle2
                              size={15}
                              className={`${c.text} mt-0.5 flex-shrink-0`}
                            />
                            <span className="font-body text-sm text-[#94A3B8] leading-relaxed">
                              {r}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[rgba(203,213,225,0.14)]">
                        <div className="flex flex-wrap gap-1.5">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className={`text-xs px-2.5 py-1 rounded-full font-mono ${c.bg} ${c.text} border ${c.border}`}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        {exp.certificate && (
                          <a
                            href={exp.certificate}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#38BDF8] hover:underline"
                          >
                            <Award size={14} />
                            View Credential →
                          </a>
                        )}
                      </div>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Education timeline */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-9 h-9 rounded-xl bg-[#CBD5E1]/10 border border-[#CBD5E1]/25 flex items-center justify-center">
                <GraduationCap size={16} className="text-[#E2E8F0]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                Education
              </h3>
            </motion.div>

            <div className="relative">
              <div className="absolute left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#38BDF8]/55 via-[#CBD5E1]/30 to-transparent" />

              {education.map((edu, i) => {
                const c = colorMap[edu.color];
                return (
                  <div key={edu.degree} className="relative pl-10 pb-6 last:pb-0">
                    <div
                      className={`absolute left-[7px] top-6 w-3.5 h-3.5 rounded-full ${c.dot} ring-4 ring-[#050608]`}
                    />

                    <TiltCard glowColor={edu.color} delay={i * 0.1} className="p-6">
                      <h4 className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC] mb-1.5 leading-snug">
                        {edu.degree}
                      </h4>
                      <p className={`font-body text-sm sm:text-base font-medium ${c.text} mb-4`}>
                        {edu.institution}
                      </p>

                      <div className="flex flex-wrap gap-4 mb-4 text-xs text-[#94A3B8] font-mono">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} className="text-[#38BDF8]" /> {edu.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#CBD5E1]" /> {edu.location}
                        </span>
                      </div>

                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${c.bg} border ${c.border}`}
                      >
                        <Code2 size={14} className={c.text} />
                        <span className={`font-mono text-xs sm:text-sm font-semibold ${c.text}`}>
                          {edu.score ? `Score: ${edu.score}` : `Status: ${edu.status}`}
                        </span>
                      </div>
                    </TiltCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
