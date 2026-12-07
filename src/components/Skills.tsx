"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  {
    title: "Languages",
    skills: ["C++", "C", "Python", "JavaScript", "TypeScript"],
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend & DB",
    skills: ["Node.js", "Express.js", "MongoDB", "Convex"],
  },
  {
    title: "Tools & Others",
    skills: ["Git", "GitHub", "Postman", "JWT", "Clerk", "Vercel"],
  },
  {
    title: "Core Concepts",
    skills: ["OOPs", "DSA", "DBMS", "REST APIs", "Auth"],
  },
  {
    title: "AI / NLP",
    skills: ["Scikit-learn", "NLTK", "Gemini API", "LDA"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-12" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass rounded-xl p-5"
              >
                <h3 className="text-sm font-semibold text-indigo-400 mb-3 uppercase tracking-wider">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm px-3 py-1.5 rounded-lg bg-white/5 text-zinc-300 border border-white/5 hover:border-indigo-500/30 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
