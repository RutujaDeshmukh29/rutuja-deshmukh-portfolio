"use client";

import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Architecture from "@/components/Architecture";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ui/ParticleBackground";
import CursorSystem from "@/components/ui/CursorSystem";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen bg-[#050608] text-[#F8FAFC] overflow-x-hidden">
        <CursorSystem />
        <ParticleBackground />
        <Navbar />
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Architecture />
        <Experience />
        <Certifications />
        <Achievements />
        <Contact />
        <Footer />
      </main>
    </MotionConfig>
  );
}
