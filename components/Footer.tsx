"use client";

import { motion } from "framer-motion";
import { Zap, Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t border-white/[0.06] px-6 py-12 md:px-10"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-base">
            Cold<span className="gradient-text">Craft</span> AI
          </span>
        </div>

        <p className="text-white/25 text-sm text-center">
          Generate cold emails that actually get replies. Powered by OpenRouter + GPT-4o.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white/70 transition-colors"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/30 hover:text-white/70 transition-colors"
          >
            <Twitter className="w-4.5 h-4.5" />
          </a>
          <span className="text-white/20 text-xs">
            © {new Date().getFullYear()} ColdCraft AI
          </span>
        </div>
      </div>
    </motion.footer>
  );
}
