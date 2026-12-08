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
  color: "violet" | "indigo" | "cyan";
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
    color: "violet",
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
  color: "violet" | "indigo" | "cyan";
}

const education: EducationItem[] = [
  {
    degree: "B.E. – Artificial Intelligence & Data Science",
    institution: "MET Institute of Engineering, Bhujbal Knowledge City, Nashik",
    period: "2026 – Jun 2029 (Expected)",
    location: "Nashik, Maharashtra",
    status: "Pursuing",
    icon: GraduationCap,
    color: "violet",
  },
  {
    degree: "Diploma – Artificial Intelligence & Machine Learning",
    institution: "K. K. Wagh Polytechnic",
    period: "2023 – 2026 (Completed)",
    location: "Nashik, Maharashtra",
    score: "89.76%",
    icon: GraduationCap,
    color: "indigo",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Shree Ram Vidhyalaya",
    period: "Completed May 2023",
    location: "Nashik, Maharashtra",
    score: "92.80%",
    icon: GraduationCap,
    color: "cyan",
  },
];

const colorMap = {
  violet: {
    text: "text-[#A98BFF]",
    border: "border-[#8957FF]/30",
    bg: "bg-[#8957FF]/12",
    dot: "bg-[#8957FF] shadow-[0_0_12px_rgba(137,87,255,0.85)]",
  },
  indigo: {
    text: "text-[#8E82FF]",
    border: "border-[#6555E8]/35",
    bg: "bg-[#6555E8]/12",
    dot: "bg-[#6555E8] shadow-[0_0_12px_rgba(101,85,232,0.85)]",
  },
  cyan: {
    text: "text-[#39BDF8]",
    border: "border-[#39BDF8]/30",
    bg: "bg-[#39BDF8]/10",
    dot: "bg-[#39BDF8] shadow-[0_0_12px_rgba(57,189,248,0.8)]",
  },
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32 overflow-hidden">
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
              <div className="w-9 h-9 rounded-xl bg-[#8957FF]/15 border border-[#8957FF]/30 flex items-center justify-center">
                <Briefcase size={16} className="text-[#8957FF]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#F5F4FA]">
                Work Experience
              </h3>
            </motion.div>

            <div className="relative">
              <div className="absolute left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#8957FF]/55 via-[#6555E8]/25 to-transparent" />

              {experience.map((exp, i) => {
                const c = colorMap[exp.color];
                return (
                  <div key={exp.role} className="relative pl-10 pb-8">
                    <div
                      className={`absolute left-[7px] top-6 w-3.5 h-3.5 rounded-full ${c.dot} ring-4 ring-[#070711]`}
                    />

                    <TiltCard glowColor={exp.color} delay={i * 0.1} className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                        <div>
                          <h4 className="font-display text-xl font-bold text-[#F5F4FA] mb-1">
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

                      <div className="flex flex-wrap gap-4 mb-5 text-xs text-[#A5A2B5] font-mono">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} className="text-[#39BDF8]" /> {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#8957FF]" /> {exp.location}
                        </span>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {exp.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2.5">
                            <CheckCircle2
                              size={15}
                              className={`${c.text} mt-0.5 flex-shrink-0`}
                            />
                            <span className="font-body text-sm text-[#A5A2B5] leading-relaxed">
                              {r}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[rgba(150,125,255,0.14)]">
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
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#39BDF8] hover:underline"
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
              <div className="w-9 h-9 rounded-xl bg-[#39BDF8]/12 border border-[#39BDF8]/30 flex items-center justify-center">
                <GraduationCap size={16} className="text-[#39BDF8]" />
              </div>
              <h3 className="font-display text-lg font-bold text-[#F5F4FA]">
                Education
              </h3>
            </motion.div>

            <div className="relative">
              <div className="absolute left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#8957FF]/55 via-[#39BDF8]/30 to-transparent" />

              {education.map((edu, i) => {
                const c = colorMap[edu.color];
                return (
                  <div key={edu.degree} className="relative pl-10 pb-6 last:pb-0">
                    <div
                      className={`absolute left-[7px] top-6 w-3.5 h-3.5 rounded-full ${c.dot} ring-4 ring-[#070711]`}
                    />

                    <TiltCard glowColor={edu.color} delay={i * 0.1} className="p-6">
                      <h4 className="font-display text-lg sm:text-xl font-bold text-[#F5F4FA] mb-1.5 leading-snug">
                        {edu.degree}
                      </h4>
                      <p className={`font-body text-sm sm:text-base font-medium ${c.text} mb-4`}>
                        {edu.institution}
                      </p>

                      <div className="flex flex-wrap gap-4 mb-4 text-xs text-[#A5A2B5] font-mono">
                        <span className="flex items-center gap-1.5">
                          <Calendar size={13} className="text-[#39BDF8]" /> {edu.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#8957FF]" /> {edu.location}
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
