"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowDown, ExternalLink } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/15 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-indigo-400 font-medium mb-4 tracking-wide">
            Hi, I&apos;m Amrutha Kommina 👋
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Full Stack Developer
            <br />
            <span className="gradient-text">&amp; Builder</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 mb-8 leading-relaxed">
            B.Tech Electrical Engineering student at{" "}
            <span className="text-zinc-200 font-medium">IIT Ropar</span>. I craft
            modern web applications with React, Next.js, Node.js & MongoDB.
            Currently seeking software internships.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all hover:scale-105"
            >
              View Projects
              <ExternalLink size={16} />
            </a>
            <a
              href="mailto:amruthak910@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 text-zinc-200 font-medium transition-all"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a
              href="https://github.com/amrutha-kommina"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <a
              href="https://linkedin.com/in/amrutha-kommina"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:amruthak910@gmail.com"
              className="text-zinc-400 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-zinc-500 hover:text-indigo-400 transition-colors">
            <ArrowDown size={24} className="animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
