import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rutuja Deshmukh | AI Engineer — Generative AI • RAG • Multi-Agent Systems",
  description:
    "AI Engineer pursuing B.E. in Artificial Intelligence & Data Science at MET Institute of Engineering, Bhujbal Knowledge City, Nashik (expected June 2029). Specializing in Generative AI, RAG pipelines, Multi-Agent Systems, and LangGraph workflows.",
  keywords: [
    "AI Engineer", "Generative AI", "RAG", "LangChain", "LangGraph",
    "Multi-Agent Systems", "Python", "FastAPI", "ChromaDB", "LLM Applications",
    "Rutuja Deshmukh", "AI Portfolio", "AI & Data Science", "MET Institute of Engineering",
  ],
  authors: [{ name: "Rutuja Deshmukh" }],
  openGraph: {
    title: "Rutuja Deshmukh | AI Engineer",
    description: "Building intelligent AI systems with RAG, LangGraph, and modern AI stacks.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rutuja Deshmukh | AI Engineer",
    description: "Building intelligent AI systems with RAG, LangGraph, and modern AI stacks.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased overflow-x-hidden bg-[#050608] text-[#F8FAFC] selection:bg-[#38BDF8]/25 selection:text-[#F8FAFC]">
        {children}
      </body>
    </html>
  );
}
