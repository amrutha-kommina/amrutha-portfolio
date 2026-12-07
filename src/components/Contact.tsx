"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin, MapPin } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-16 h-1 bg-indigo-500 rounded mx-auto mb-6" />
          <p className="text-zinc-400 max-w-xl mx-auto mb-12">
            I&apos;m currently looking for software internship opportunities.
            Whether you have a role in mind or just want to connect, feel free to
            reach out!
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <a
              href="mailto:amruthak910@gmail.com"
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-all hover:scale-105"
            >
              <Mail size={18} />
              amruthak910@gmail.com
            </a>
            <div className="flex items-center gap-4 text-zinc-400">
              <a
                href="https://github.com/amrutha-kommina"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass hover:text-white hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/amrutha-kommina"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full glass hover:text-white hover:bg-white/10 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <p className="text-sm text-zinc-500 flex items-center justify-center gap-2">
            <MapPin size={14} />
            IIT Ropar, Punjab, India
          </p>
        </motion.div>
      </div>
    </section>
  );
}
