"use client";

import { motion } from "framer-motion";

function SkeletonBlock({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-lg shimmer bg-white/[0.04] ${className}`}
    />
  );
}

function SkeletonCard({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass rounded-2xl p-6 border border-white/[0.08]"
    >
      <div className="flex items-center gap-3 mb-5">
        <SkeletonBlock className="w-9 h-9 rounded-lg" />
        <SkeletonBlock className="h-4 w-32" />
      </div>
      <div className="space-y-2.5">
        <SkeletonBlock className="h-3.5 w-full" />
        <SkeletonBlock className="h-3.5 w-5/6" />
        <SkeletonBlock className="h-3.5 w-4/5" />
        <SkeletonBlock className="h-3.5 w-full" />
        <SkeletonBlock className="h-3.5 w-3/4" />
        <SkeletonBlock className="h-3.5 w-5/6" />
        <SkeletonBlock className="h-3.5 w-2/3" />
      </div>
      <div className="flex gap-2 mt-5">
        <SkeletonBlock className="h-8 w-20 rounded-lg" />
        <SkeletonBlock className="h-8 w-28 rounded-lg" />
      </div>
    </motion.div>
  );
}

export default function Loading() {
  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-3 px-1 mb-2"
      >
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-blue-500"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
        <span className="text-sm text-white/40 font-medium">
          Crafting your personalized outreach...
        </span>
      </motion.div>
      <SkeletonCard delay={0} />
      <SkeletonCard delay={0.1} />
      <SkeletonCard delay={0.2} />
      <SkeletonCard delay={0.3} />
    </div>
  );
}
