"use client";

import { motion } from "framer-motion";
import { ArrowDown, Zap, Mail, Linkedin, RefreshCw, Briefcase } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-5 h-5" />,
    label: "Personalized AI",
    desc: "Tailored to every recipient",
    color: "from-blue-500/20 to-blue-600/10 border-blue-500/20",
    iconColor: "text-blue-400",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Cold Emails",
    desc: "High-converting email copy",
    color: "from-violet-500/20 to-violet-600/10 border-violet-500/20",
    iconColor: "text-violet-400",
  },
  {
    icon: <Linkedin className="w-5 h-5" />,
    label: "LinkedIn Messages",
    desc: "Connection requests & InMail",
    color: "from-indigo-500/20 to-indigo-600/10 border-indigo-500/20",
    iconColor: "text-indigo-400",
  },
  {
    icon: <RefreshCw className="w-5 h-5" />,
    label: "Follow-up Emails",
    desc: "Never lose a warm lead",
    color: "from-sky-500/20 to-sky-600/10 border-sky-500/20",
    iconColor: "text-sky-400",
  },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.6 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-10 px-6 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-indigo-500/8 rounded-full blur-[90px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-medium mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          AI-Powered Outreach · Powered by GPT-4o
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.05] mb-6"
        >
          Generate Cold Emails
          <br />
          <span className="gradient-text">That Actually Get Replies</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl leading-relaxed mb-10"
        >
          Create AI-powered personalized outreach emails for jobs, internships,
          networking, sales, and founders. Stop sending emails that get ignored.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <a href="#generator">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-xl font-semibold text-base bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-xl shadow-blue-500/25 transition-all flex items-center gap-2.5"
            >
              <Zap className="w-4.5 h-4.5" />
              Start Generating — It&apos;s Free
            </motion.button>
          </a>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-xl font-medium text-base glass glass-hover text-white/70 hover:text-white flex items-center gap-2"
          >
            <Briefcase className="w-4 h-4" />
            See Examples
          </motion.button>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-3xl"
        >
          {features.map((f) => (
            <motion.div
              key={f.label}
              variants={item}
              whileHover={{ y: -4, scale: 1.02 }}
              className={`glass rounded-2xl p-4 border bg-gradient-to-b ${f.color} text-left cursor-default`}
            >
              <div className={`mb-2.5 ${f.iconColor}`}>{f.icon}</div>
              <div className="text-sm font-semibold text-white mb-0.5">{f.label}</div>
              <div className="text-xs text-white/40">{f.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-2 text-white/20"
        >
          <span className="text-xs font-medium tracking-widest uppercase">
            Try it now
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
