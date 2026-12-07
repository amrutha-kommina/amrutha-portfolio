"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Second Brain",
    description:
      "Full-stack personal knowledge management platform. Store articles, notes, videos & more with JWT auth, smart tagging, powerful search, public sharing, and dark/light themes.",
    tech: ["TypeScript", "React", "Node.js", "Express", "MongoDB", "Tailwind"],
    live: "https://second-brain-woad-six.vercel.app",
    github: "https://github.com/amrutha-kommina/second-brain",
    featured: true,
  },
  {
    title: "Splitr",
    description:
      "AI-powered expense sharing app inspired by Splitwise. Group creation, expense splitting, settlement tracking, Google auth via Clerk, Gemini AI assistance, and email notifications.",
    tech: ["Next.js", "React", "Convex", "Clerk", "Gemini AI", "Tailwind"],
    live: "https://splitr-taupe.vercel.app",
    github: "https://github.com/amrutha-kommina/splitr",
    featured: true,
  },
  {
    title: "LDA Topic Modeling",
    description:
      "Unsupervised topic modeling system that discovers hidden semantic topics from 18K+ text documents. Full NLP pipeline with evaluation using NMI, confusion matrices, and t-SNE visualizations.",
    tech: ["Python", "Scikit-learn", "NLTK", "Pandas", "NumPy"],
    github: "https://github.com/amrutha-kommina/LDA-Topic-Modeling",
    featured: true,
  },
  {
    title: "CineScope",
    description:
      "Movie discovery and exploration web app with modern UI and responsive design.",
    tech: ["JavaScript", "React"],
    live: "https://cine-scope-sand.vercel.app",
    github: "https://github.com/amrutha-kommina/CineScope",
    featured: false,
  },
  {
    title: "Healthcare App",
    description:
      "Frontend healthcare interface focused on clean UX and accessibility.",
    tech: ["JavaScript", "React"],
    live: "https://healthcare-two-ecru.vercel.app",
    github: "https://github.com/amrutha-kommina/healthcare",
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mb-4" />
          <p className="text-zinc-400 mb-12 max-w-2xl">
            A selection of projects that showcase my full-stack and AI skills.
            More on my{" "}
            <a
              href="https://github.com/amrutha-kommina"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:underline"
            >
              GitHub
            </a>
            .
          </p>

          <div className="grid gap-8">
            {projects
              .filter((p) => p.featured)
              .map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group glass rounded-2xl p-6 sm:p-8 hover:border-indigo-500/30 transition-all duration-300"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-indigo-300 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                          aria-label="GitHub"
                        >
                          <Github size={18} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
                          aria-label="Live demo"
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-zinc-400 mb-5 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
          </div>

          {/* Other projects */}
          <div className="mt-12 grid sm:grid-cols-2 gap-6">
            {projects
              .filter((p) => !p.featured)
              .map((project, i) => (
                <motion.a
                  key={project.title}
                  href={project.live || project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="group glass rounded-xl p-5 hover:border-indigo-500/30 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white group-hover:text-indigo-300">
                      {project.title}
                    </h4>
                    <ArrowUpRight
                      size={16}
                      className="text-zinc-500 group-hover:text-indigo-400 transition-colors"
                    />
                  </div>
                  <p className="text-sm text-zinc-400 mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
