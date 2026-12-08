"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Download,
  MapPin,
  Send,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import TiltCard from "./ui/TiltCard";
import Magnetic from "./ui/Magnetic";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "deshmukhrutuja2908@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=deshmukhrutuja2908@gmail.com&su=Hello%20Rutuja&body=Hi%20Rutuja%2C%0A%0AI%20would%20like%20to%20connect%20about%20...",
    color: "violet" as const,
    desc: "Drop me a message anytime",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/RutujaDeshmukh29",
    href: "https://github.com/RutujaDeshmukh29",
    color: "indigo" as const,
    desc: "Explore my code & projects",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/rutuja-deshmukh29",
    href: "https://linkedin.com/in/rutuja-deshmukh29",
    color: "cyan" as const,
    desc: "Connect professionally",
  },
  {
    icon: Download,
    label: "Resume",
    value: "Download PDF",
    href: "/Rutuja_Deshmukh_Resume.pdf",
    color: "violet" as const,
    desc: "Get my full CV",
    download: true,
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

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8957FF]/25 to-transparent pointer-events-none"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow mb-3">Get In Touch</p>
          <h2 className="section-title mb-5">
            Let&apos;s Build Something
            <br />
            <span className="text-gradient-accent">Intelligent Together</span>
          </h2>
          <p className="font-body text-[#A5A2B5] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            I&apos;m actively looking for AI engineering roles, internships, and collaborations.
            If you&apos;re working on something exciting in AI, I&apos;d love to chat.
          </p>
        </motion.div>

        {/* Main CTA card */}
        <TiltCard
          glowColor="violet"
          tiltMax={2.5}
          className="rounded-3xl p-7 sm:p-10 md:p-12 border-[rgba(137,87,255,0.28)] mb-6"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/25">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-emerald-300 text-xs">
                  Open to Opportunities
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F4FA] mb-3">
                Work with Me as an AI Engineer
              </h3>
              <p className="font-body text-[#A5A2B5] leading-relaxed mb-6">
                Specializing in RAG pipelines, multi-agent systems, LangGraph workflows,
                and full-stack AI applications. Ready to bring production-grade AI to your team.
              </p>
              <div className="flex items-center gap-2 text-[#A5A2B5] text-sm">
                <MapPin size={14} className="text-[#39BDF8]" />
                <span className="font-mono">Nashik, Maharashtra, India</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Magnetic className="w-full">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=deshmukhrutuja2908@gmail.com&su=Hello%20Rutuja&body=Hi%20Rutuja%2C%0A%0AI%20would%20like%20to%20connect%20about%20..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex items-center justify-center gap-2 py-3.5 w-full"
                >
                  <Send size={16} />
                  Send Email
                </a>
              </Magnetic>
              <Magnetic className="w-full">
                <a
                  href="https://linkedin.com/in/rutuja-deshmukh29"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex items-center justify-center gap-2 py-3.5 w-full"
                >
                  <Linkedin size={16} className="text-[#39BDF8]" />
                  Connect on LinkedIn
                  <ExternalLink size={13} />
                </a>
              </Magnetic>
              <Magnetic className="w-full">
                <a
                  href="/Rutuja_Deshmukh_Resume.pdf"
                  download
                  className="btn-ghost flex items-center justify-center gap-2 py-3.5 w-full"
                >
                  <Download size={16} className="text-[#8957FF]" />
                  Download Resume
                </a>
              </Magnetic>
            </div>
          </div>
        </TiltCard>

        {/* Contact links grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
          {contactLinks.map(({ icon: Icon, label, value, href, color, desc, download }, i) => {
            const c = colorMap[color];
            const isMailto = typeof href === "string" && href.startsWith("mailto:");
            return (
              <TiltCard key={label} glowColor={color} delay={i * 0.06} className="group">
                <a
                  href={href}
                  target={download || isMailto ? undefined : "_blank"}
                  rel={download || isMailto ? undefined : "noopener noreferrer"}
                  download={download}
                  className="block p-5 text-center"
                >
                  <div
                    className={`w-10 h-10 rounded-xl ${c.bg} border ${c.border} flex items-center justify-center mx-auto mb-3 transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={18} className={c.text} />
                  </div>
                  <div className="font-display font-semibold text-[#F5F4FA] text-sm mb-1">
                    {label}
                  </div>
                  <div className="font-mono text-xs text-[#A5A2B5] truncate">{value}</div>
                  <div
                    className={`font-body text-xs ${c.text} mt-2 opacity-75 group-hover:opacity-100 transition-opacity`}
                  >
                    {desc}
                  </div>
                </a>
              </TiltCard>
            );
          })}
        </div>

        {/* Availability note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-2 glass-surface px-5 py-2.5 rounded-full">
            <Sparkles size={14} className="text-[#39BDF8]" />
            <span className="font-body text-sm text-[#A5A2B5]">
              Available for{" "}
              <span className="text-[#F5F4FA] font-medium">full-time</span>,{" "}
              <span className="text-[#F5F4FA] font-medium">internship</span>, and{" "}
              <span className="text-[#F5F4FA] font-medium">freelance</span> AI roles
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
