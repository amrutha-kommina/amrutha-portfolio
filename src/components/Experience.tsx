"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "President",
    org: "Society of Women Engineers, IIT Ropar",
    period: "July 2026 – Present",
    description:
      "Leading the chapter, organizing technical workshops, mentorship programs, and initiatives to empower women in engineering.",
  },
  {
    role: "Tech Coordinator",
    org: "Society of Women Engineers, IIT Ropar",
    period: "June 2025 – May 2026",
    description:
      "Managed technical events, workshops, and digital infrastructure for the society.",
  },
  {
    role: "Representative",
    org: "Badminton Club, IIT Ropar",
    period: "June 2025 – May 2026",
    description: "Represented the club and coordinated activities.",
  },
];

const achievements = [
  "ATF Finalist — AlgoUniversity (Dec 2025)",
  "Winner — SWOT Analysis by SWE, IIT Ropar (2024)",
  "Finalist — Shark Tank by Robotics Club, IIT Ropar (2024)",
  "CS50X & CS50P — Harvard University",
  "FLY Scholar — Foundation For Excellence (2025)",
  "Co-Head, Hospitality — Advitiya'26, IIT Ropar",
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Experience & <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-12" />

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Positions */}
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-6">
                Positions of Responsibility
              </h3>
              <div className="space-y-6 relative before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-indigo-500/30">
                {experiences.map((exp, i) => (
                  <motion.div
                    key={exp.role + exp.period}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="relative pl-8"
                  >
                    <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full bg-indigo-500 border-2 border-[#0a0a0f]" />
                    <p className="text-sm text-indigo-400 mb-1">{exp.period}</p>
                    <h4 className="font-medium text-white">{exp.role}</h4>
                    <p className="text-sm text-zinc-400 mb-1">{exp.org}</p>
                    <p className="text-sm text-zinc-500">{exp.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="text-lg font-semibold text-zinc-200 mb-6">
                Achievements & Certifications
              </h3>
              <div className="space-y-3">
                {achievements.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                    className="flex items-start gap-3 glass rounded-lg px-4 py-3"
                  >
                    <span className="text-indigo-400 mt-0.5">▹</span>
                    <span className="text-sm text-zinc-300">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
