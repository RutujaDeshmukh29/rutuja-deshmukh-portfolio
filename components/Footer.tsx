"use client";

import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import Magnetic from "./ui/Magnetic";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-[rgba(150,125,255,0.16)] bg-[#070711]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#8957FF] via-[#6555E8] to-[#39BDF8]/80 flex items-center justify-center shadow-[0_0_16px_rgba(137,87,255,0.4)]">
              <span className="font-display font-bold text-sm text-[#F5F4FA]">R</span>
            </div>
            <div>
              <div className="font-display font-bold text-[#F5F4FA]">Rutuja Deshmukh</div>
              <div className="font-mono text-xs text-[#A5A2B5]">AI Engineer</div>
            </div>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {["About", "Projects", "Experience", "Contact"].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="font-body text-sm text-[#A5A2B5] hover:text-[#F5F4FA] transition-colors"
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
                  className="w-9 h-9 glass-surface rounded-full flex items-center justify-center text-[#A5A2B5] hover:text-[#F5F4FA] hover:border-[#8957FF]/50 transition-all"
                >
                  <Icon size={15} />
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[rgba(150,125,255,0.12)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-xs text-[#A5A2B5]/70 flex items-center gap-1.5">
            Built with <Heart size={11} className="text-[#8957FF]" /> by Rutuja Deshmukh
            &nbsp;·&nbsp; © {new Date().getFullYear()}
          </p>
          <p className="font-mono text-xs text-[#A5A2B5]/70">
            Next.js · TypeScript · Tailwind · Framer Motion
          </p>
          <Magnetic strength={0.2}>
            <button
              onClick={scrollTop}
              className="glass-surface rounded-full p-2.5 text-[#A5A2B5] hover:text-[#F5F4FA] hover:border-[#8957FF]/50 transition-all"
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
