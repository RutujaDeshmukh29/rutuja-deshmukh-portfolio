"use client";

import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import Magnetic from "./ui/Magnetic";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-[rgba(203,213,225,0.14)] bg-[#050608]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#E2E8F0] via-[#7DD3FC] to-[#0EA5E9] flex items-center justify-center shadow-[0_0_16px_rgba(56,189,248,0.4)]">
              <span className="font-display font-bold text-sm text-[#050608]">R</span>
            </div>
            <div>
              <div className="font-display font-bold text-[#F8FAFC]">Rutuja Deshmukh</div>
              <div className="font-mono text-xs text-[#94A3B8]">AI Engineer</div>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {["About", "Projects", "Experience", "Contact"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="font-body text-sm text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
              >
                {label}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {[
              { icon: Github, href: "https://github.com/RutujaDeshmukh29", label: "GitHub" },
              { icon: Linkedin, href: "https://linkedin.com/in/rutuja-deshmukh29", label: "LinkedIn" },
              { icon: Mail, href: "mailto:deshmukhrutuja2908@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <Magnetic key={label} strength={0.2}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 glass-surface rounded-full flex items-center justify-center text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-all"
                >
                  <Icon size={15} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[rgba(203,213,225,0.1)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-xs text-[#94A3B8]/80 flex items-center gap-1.5">
            Built with <Heart size={11} className="text-[#38BDF8]" /> by Rutuja Deshmukh
            &nbsp;·&nbsp; © {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs text-[#94A3B8]/80">
            Next.js · TypeScript · Tailwind · Framer Motion
          </p>
          <Magnetic strength={0.2}>
            <button
              onClick={scrollTop}
              className="glass-surface rounded-full p-2.5 text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#38BDF8]/50 transition-all"
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
