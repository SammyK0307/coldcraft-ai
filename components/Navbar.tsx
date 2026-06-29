"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-10"
    >
      {/* backdrop blur bar */}
      <div className="absolute inset-0 bg-[#030303]/70 backdrop-blur-xl border-b border-white/[0.04]" />

      <div className="relative flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-lg tracking-tight">
          Cold<span className="gradient-text">Craft</span> AI
        </span>
      </div>

      <div className="relative flex items-center gap-6">
        <a
          href="#generator"
          className="text-sm text-white/60 hover:text-white transition-colors hidden sm:block"
        >
          Generator
        </a>
        <a
          href="#generator"
          className="text-sm px-4 py-2 rounded-lg bg-white/[0.06] border border-white/[0.1] hover:bg-white/[0.1] hover:border-white/[0.16] transition-all text-white/90 font-medium"
        >
          Try Free
        </a>
      </div>
    </motion.nav>
  );
}
