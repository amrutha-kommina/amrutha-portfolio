"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-10" />

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-5 text-zinc-300 leading-relaxed">
              <p>
                I&apos;m a third-year undergraduate at the{" "}
                <strong className="text-white">Indian Institute of Technology, Ropar</strong>,
                pursuing a B.Tech in Electrical Engineering with a strong focus
                on software development.
              </p>
              <p>
                I love building full-stack applications that solve real problems.
                From personal knowledge management systems to AI-powered expense
                trackers, I enjoy working across the stack — designing clean UIs,
                crafting robust APIs, and integrating intelligent features.
              </p>
              <p>
                Beyond code, I serve as the{" "}
                <strong className="text-white">President of the Society of Women Engineers</strong>{" "}
                at IIT Ropar and actively contribute to campus tech and leadership
                communities.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Facts</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-400">Education</span>
                  <span className="text-zinc-200">B.Tech EE, IIT Ropar</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-400">Location</span>
                  <span className="text-zinc-200">Ropar, India</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-zinc-400">Focus</span>
                  <span className="text-zinc-200">Full Stack Development</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Coding</span>
                  <span className="text-zinc-200">LeetCode · Codeforces</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}