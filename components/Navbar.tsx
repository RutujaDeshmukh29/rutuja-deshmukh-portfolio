"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from "framer-motion";
import { Menu, X, ExternalLink, ArrowRight } from "lucide-react";
import Magnetic from "./ui/Magnetic";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#architecture", label: "AI Systems" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [navHovered, setNavHovered] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const navSheen = useMotionTemplate`radial-gradient(280px circle at ${cursorX}px ${cursorY}px, rgba(56, 189, 248, 0.16), rgba(226, 232, 240, 0.06) 48%, transparent 75%)`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleNavMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    cursorX.set(e.clientX - rect.left);
    cursorY.set(e.clientY - rect.top);
  };

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none"
      >
        <div
          ref={navRef}
          onMouseMove={handleNavMouseMove}
          onMouseEnter={() => setNavHovered(true)}
          onMouseLeave={() => setNavHovered(false)}
          className={`pointer-events-auto relative max-w-6xl mx-auto rounded-full px-3 sm:px-4 py-2 transition-all duration-300 glass-surface ${
            scrolled
              ? "shadow-[0_12px_40px_-10px_rgba(5,6,8,0.92),0_0_24px_-8px_rgba(56,189,248,0.28)] border-[rgba(203,213,225,0.26)]"
              : "shadow-[0_8px_32px_-12px_rgba(5,6,8,0.8)]"
          }`}
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-300"
            style={{ background: navSheen, opacity: navHovered ? 1 : 0 }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            {/* Brand */}
            <a href="#" className="flex items-center gap-2.5 pl-1 group">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#E2E8F0] via-[#7DD3FC] to-[#0EA5E9] flex items-center justify-center shadow-[0_0_18px_rgba(56,189,248,0.45)] group-hover:shadow-[0_0_24px_rgba(56,189,248,0.75)] transition-shadow duration-300">
                <span className="font-display font-bold text-sm text-[#050608]">R</span>
              </div>
              <span className="font-display font-bold text-[#F8FAFC] text-base tracking-tight">
                Rutuja<span className="text-[#38BDF8]">.</span>
              </span>
            </a>

            {/* Desktop links */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
              {navLinks.map((link) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative px-3.5 py-1.5 rounded-full font-body text-[13px] font-medium transition-colors duration-200 ${
                      isActive
                        ? "text-[#F8FAFC]"
                        : "text-[#94A3B8] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/45 shadow-[0_0_18px_rgba(56,189,248,0.3)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="hidden lg:flex items-center gap-2">
              <div className="h-4 w-px bg-[rgba(203,213,225,0.2)] mr-1" />
              <Magnetic strength={0.18}>
                <a
                  href="/Rutuja_Deshmukh_Resume.pdf"
                  download
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-display font-medium text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-white/[0.04] transition-colors"
                >
                  Resume
                  <ExternalLink size={12} className="text-[#38BDF8]" />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-display font-semibold text-[#050608] bg-gradient-to-r from-[#E2E8F0] via-[#7DD3FC] to-[#38BDF8] border border-white/40 shadow-[0_0_22px_-4px_rgba(56,189,248,0.7)] hover:shadow-[0_0_28px_-2px_rgba(56,189,248,0.95)] transition-all duration-300"
                >
                  Let&apos;s Connect
                  <ArrowRight size={13} />
                </a>
              </Magnetic>
            </div>

            {/* Mobile menu trigger */}
            <button
              className="lg:hidden text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors p-2 rounded-full hover:bg-white/[0.05]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 pt-24 pb-8 px-6 bg-[#050608]/95 backdrop-blur-2xl lg:hidden overflow-y-auto"
          >
            <div className="max-w-md mx-auto flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 px-4 rounded-xl text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#0B0E14] font-display text-lg font-medium border-b border-[rgba(203,213,225,0.12)] transition-colors flex items-center justify-between"
                >
                  {link.label}
                  <ArrowRight size={15} className="text-[#38BDF8]" />
                </motion.a>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="/Rutuja_Deshmukh_Resume.pdf"
                  download
                  onClick={() => setMobileOpen(false)}
                  className="btn-ghost text-center flex items-center justify-center gap-2"
                >
                  Download Resume
                  <ExternalLink size={14} />
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary text-center flex items-center justify-center gap-2"
                >
                  Let&apos;s Connect
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
