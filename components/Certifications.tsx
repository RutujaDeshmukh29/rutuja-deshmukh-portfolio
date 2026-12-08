"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import TiltCard from "./ui/TiltCard";

const certifications = [
  {
    name: "Introduction to Generative AI",
    issuer: "Google Cloud via Simplilearn SkillUp",
    date: "Issued May 2026",
    skills: ["Generative AI", "Large Language Models", "Prompt Engineering", "AI Workflows"],
    color: "sky" as const,
    link: "/certificates/rutuja-deshmukh-generative-ai.pdf",
  },
  {
    name: "Big Data Analytics Projects with Apache Spark",
    issuer: "Infosys Springboard",
    date: "Issued Feb 2026",
    skills: ["Apache Spark", "Big Data Analytics", "Distributed Computing"],
    color: "silver" as const,
    link: "/certificates/rutuja-deshmukh-apache-spark.pdf",
  },
  {
    name: "Python 3.4.3 Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "Issued Dec 2025",
    skills: ["Python (Programming Language)", "Problem Solving", "Data Structures"],
    color: "ice" as const,
    link: "/certificates/rutuja-deshmukh-python-iit-bombay.pdf",
  },
  {
    name: "AWS Academy Graduate – Cloud Foundations",
    issuer: "Amazon Web Services (AWS)",
    date: "Issued Oct 2025",
    skills: ["Cloud Computing", "AWS Core Services", "Cloud Security", "Deployment"],
    color: "sky" as const,
    link: "/certificates/rutuja-deshmukh-aws-foundations.pdf",
  },
  {
    name: "Java Training",
    issuer: "Spoken Tutorial Project, IIT Bombay",
    date: "Issued Apr 2025",
    skills: ["Java", "Object-Oriented Programming (OOP)"],
    color: "silver" as const,
    link: "/certificates/rutuja-deshmukh-java-iit-bombay.pdf",
  },
  {
    name: "Database Management System",
    issuer: "Infosys Springboard",
    date: "Issued Sep 2024",
    skills: ["Database Management System (DBMS)", "SQL"],
    color: "ice" as const,
    link: "/certificates/rutuja-deshmukh-dbms-infosys.pdf",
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

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32 overflow-hidden">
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
          <p className="section-eyebrow mb-3">Credentials</p>
          <h2 className="section-title mb-4">
            Professional <span className="text-gradient-accent">Certifications</span>
          </h2>
          <p className="font-body text-[#94A3B8] max-w-2xl mx-auto">
            Technical certifications and specialized training validating core skills in Generative AI, Big Data, Cloud, and Software Engineering.
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => {
            const c = colorMap[cert.color];
            return (
              <TiltCard
                key={cert.name}
                glowColor={cert.color}
                delay={i * 0.06}
                className="p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full ${c.bg} ${c.text} border ${c.border}`}
                    >
                      {cert.date}
                    </span>
                    <Award
                      size={19}
                      className={`${c.text} transition-transform duration-300 group-hover:scale-110`}
                    />
                  </div>
                  <h3 className="font-display font-bold text-[#F8FAFC] text-lg mb-1.5 leading-snug">
                    {cert.name}
                  </h3>
                  <p className="font-body text-sm text-[#94A3B8] mb-5">
                    {cert.issuer}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((s) => (
                      <span
                        key={s}
                        className="text-[11px] font-mono bg-[#050608]/75 text-[#CBD5E1] px-2.5 py-0.5 rounded-full border border-[rgba(203,213,225,0.16)]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {cert.link && (
                    <div className="border-t border-[rgba(203,213,225,0.14)] pt-4">
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-xs font-mono font-medium ${c.text} hover:underline`}
                      >
                        <ExternalLink size={12} />
                        Verify Credentials
                      </a>
                    </div>
                  )}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
