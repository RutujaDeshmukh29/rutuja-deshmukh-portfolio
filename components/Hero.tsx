"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  ArrowDown,
  Download,
  ChevronRight,
  Code2,
  Trophy,
  Layers,
  Zap,
} from "lucide-react";
import Magnetic from "./ui/Magnetic";

const typingWords = [
  "Generative AI Engineer",
  "RAG Pipeline Builder",
  "Multi-Agent Architect",
  "LLM Application Dev",
  "AI Workflow Engineer",
];

const heroStats = [
  { value: "6+", label: "AI Projects", icon: Code2 },
  { value: "89.76%", label: "Diploma AIML", icon: Trophy },
  { value: "RAG", label: "Architecture", icon: Layers },
  { value: "1", label: "Published Paper", icon: Zap },
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const [canReact, setCanReact] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  const portraitRotateX = useTransform(smoothY, [-1, 1], [8, -8]);
  const portraitRotateY = useTransform(smoothX, [-1, 1], [-8, 8]);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCanReact(finePointer && !reducedMotion);
  }, []);

  useEffect(() => {
    const word = typingWords[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < word.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80);
    } else if (!isDeleting && charIndex === word.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 45);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setWordIndex((w) => (w + 1) % typingWords.length);
    }

    setDisplayed(word.substring(0, charIndex));
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex]);

  const handlePointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canReact || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-14 lg:pt-32 lg:pb-16"
    >
      {/* Subtle silver grid & ambient sky-blue/silver horizon */}
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-[8%] -translate-y-1/2 w-[640px] h-[640px] rounded-full blur-[160px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(203,213,225,0.08) 48%, transparent 72%)",
        }}
      />

      {/* Sweeping silver-to-sky horizon arc */}
      <svg
        aria-hidden="true"
        className="hidden md:block absolute inset-0 w-full h-full pointer-events-none opacity-35"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="heroHorizon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#CBD5E1" stopOpacity="0" />
            <stop offset="50%" stopColor="#CBD5E1" stopOpacity="0.4" />
            <stop offset="85%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-80 760 C 320 620, 860 640, 1520 510"
          stroke="url(#heroHorizon)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Main Split Landing Grid */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Big Name, Role, Tagline, CTAs, Stats */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            {/* Top status + greeting row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-5"
            >
              <span className="inline-flex items-center gap-2 glass-surface rounded-full px-3.5 py-1.5">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse shadow-[0_0_10px_#38BDF8]" />
                <span className="text-xs font-mono text-[#E2E8F0] tracking-wide">
                  Open to AI Engineering Roles
                </span>
              </span>
              <span className="font-mono text-[#38BDF8] text-xs sm:text-sm tracking-[0.18em] uppercase">
                Hello, I&apos;m
              </span>
            </motion.div>

            {/* Big Prominent Name */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl sm:text-7xl lg:text-[5.25rem] xl:text-[6rem] font-bold tracking-tight mb-4 leading-[0.98]"
            >
              <span className="block text-[#F8FAFC]">Rutuja</span>
              <span className="block text-gradient-accent">Deshmukh</span>
            </motion.h1>

            {/* Typing role */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="flex items-center justify-center lg:justify-start gap-3 mb-5"
            >
              <span className="h-px w-8 bg-gradient-to-r from-[#CBD5E1] to-[#38BDF8] hidden sm:block" />
              <div className="h-8 flex items-center gap-1">
                <span className="font-display text-xl sm:text-2xl font-semibold text-[#E2E8F0]">
                  {displayed}
                </span>
                <span className="typing-cursor font-display text-xl sm:text-2xl text-[#38BDF8] font-light">
                  |
                </span>
              </div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.55 }}
              className="font-body text-[#94A3B8] text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              I build intelligent AI systems using{" "}
              <span className="text-[#38BDF8] font-medium">RAG architectures</span>,{" "}
              <span className="text-[#E2E8F0] font-medium">LangGraph workflows</span>, and{" "}
              <span className="text-[#7DD3FC] font-medium">multi-agent orchestration</span>.
              Turning cutting-edge AI research into production-ready applications.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.55 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 mb-8"
            >
              <Magnetic>
                <a href="#projects" className="btn-primary flex items-center gap-2 text-sm px-6 py-3">
                  View Projects
                  <ChevronRight size={16} />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="https://github.com/RutujaDeshmukh29"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex items-center gap-2 text-sm"
                >
                  <Github size={15} className="text-[#CBD5E1]" />
                  GitHub
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/Rutuja_Deshmukh_Resume.pdf"
                  download
                  className="btn-ghost flex items-center gap-2 text-sm"
                >
                  <Download size={15} className="text-[#38BDF8]" />
                  Resume
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/Rutuja_Deshmukh_Tech_Profile.pdf"
                  download
                  className="btn-ghost flex items-center gap-2 text-sm"
                >
                  <Download size={15} className="text-[#CBD5E1]" />
                  Tech Profile
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn-ghost flex items-center gap-2 text-sm">
                  <Linkedin size={15} className="text-[#38BDF8]" />
                  Let&apos;s Connect
                </a>
              </Magnetic>
            </motion.div>

            {/* Unified Glass Stats Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="glass rounded-2xl max-w-2xl mx-auto lg:mx-0 px-3 sm:px-5 py-3.5"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(203,213,225,0.16)]">
                {heroStats.map(({ value, label, icon: Icon }) => (
                  <div key={label} className="py-2 sm:py-1 px-2.5 text-center group">
                    <div className="flex items-center justify-center gap-1.5 mb-0.5">
                      <Icon
                        size={14}
                        className="text-[#CBD5E1] group-hover:text-[#38BDF8] transition-colors"
                      />
                      <span className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]">
                        {value}
                      </span>
                    </div>
                    <div className="font-mono text-[10px] text-[#94A3B8] uppercase tracking-[0.14em]">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Large Prominent Portrait + Orbital Ring */}
          <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2 lg:-mt-16 xl:-mt-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center w-[310px] h-[310px] sm:w-[390px] sm:h-[390px] lg:w-[450px] lg:h-[450px] xl:w-[500px] xl:h-[500px]"
            >
              {/* Deep sky-blue & silver ambient backlight */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full blur-3xl opacity-75 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(56,189,248,0.38) 0%, rgba(203,213,225,0.18) 48%, rgba(14,165,233,0.1) 72%, transparent 82%)",
                }}
              />

              {/* Outer dashed precision silver ring */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-3 rounded-full border border-dashed border-[rgba(203,213,225,0.24)] pointer-events-none"
              />

              {/* Tilted cursor-reactive orbital sky-blue & silver light ring */}
              <motion.div
                aria-hidden="true"
                style={
                  canReact
                    ? {
                        rotateX: portraitRotateX,
                        rotateY: portraitRotateY,
                        transformPerspective: 900,
                      }
                    : undefined
                }
                className="absolute -inset-8 sm:-inset-10 pointer-events-none flex items-center justify-center"
              >
                <div
                  className="w-full h-[52%] rounded-full border border-[#38BDF8]/45 shadow-[0_0_24px_rgba(56,189,248,0.22)] relative"
                  style={{ transform: "rotate(-16deg)" }}
                >
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 block"
                  >
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#38BDF8] shadow-[0_0_16px_#38BDF8]" />
                  </motion.span>
                </div>
              </motion.div>

              {/* Main Large Circular Portrait */}
              <motion.div
                style={
                  canReact
                    ? {
                        rotateX: portraitRotateX,
                        rotateY: portraitRotateY,
                        transformPerspective: 1000,
                      }
                    : undefined
                }
                className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-[#F8FAFC] via-[#7DD3FC] to-[#0EA5E9] shadow-[0_0_60px_-8px_rgba(56,189,248,0.55)]"
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0B0E14]">
                  <Image
                    src="/profile.png"
                    alt="Rutuja Deshmukh"
                    fill
                    sizes="(max-width: 640px) 310px, (max-width: 1024px) 390px, 500px"
                    className="object-cover object-top scale-[1.03]"
                    priority
                  />
                  {/* Subtle bottom vignette blending portrait into dark obsidian UI */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 35%, transparent 56%, rgba(5,6,8,0.58) 100%)",
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-10 lg:mt-14 flex justify-center"
        >
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1.5 text-[#94A3B8]/80 hover:text-[#F8FAFC] transition-colors"
          >
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase">scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={16} className="text-[#38BDF8]" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
