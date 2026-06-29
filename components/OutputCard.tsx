"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Download, RefreshCw, LucideIcon } from "lucide-react";

interface OutputCardProps {
  title: string;
  content: string;
  icon: LucideIcon;
  iconColor: string;
  gradient: string;
  delay?: number;
  onRegenerate?: () => void;
  isRegenerating?: boolean;
}

export default function OutputCard({
  title,
  content,
  icon: Icon,
  iconColor,
  gradient,
  delay = 0,
  onRegenerate,
  isRegenerating = false,
}: OutputCardProps) {
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setShowToast(true);
      setTimeout(() => {
        setCopied(false);
        setShowToast(false);
      }, 2000);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = content;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative group"
    >
      {/* Subtle border glow on hover */}
      <div
        className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm bg-gradient-to-br ${gradient}`}
        style={{ padding: 1 }}
      />

      <div className="relative glass rounded-2xl border border-white/[0.08] group-hover:border-white/[0.14] transition-all duration-300 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div
              className={`w-8 h-8 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
            >
              <Icon className={`w-4 h-4 ${iconColor}`} />
            </div>
            <span className="font-semibold text-white/90 text-sm">{title}</span>
          </div>

          <div className="flex items-center gap-2">
            {onRegenerate && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onRegenerate}
                disabled={isRegenerating}
                className="p-1.5 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all"
                title="Regenerate"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isRegenerating ? "animate-spin" : ""}`}
                />
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload}
              className="p-1.5 rounded-lg text-white/30 hover:text-white/70 hover:bg-white/[0.06] transition-all"
              title="Download TXT"
            >
              <Download className="w-3.5 h-3.5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopy}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                copied
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "bg-white/[0.06] text-white/60 hover:bg-white/[0.1] hover:text-white border border-transparent"
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="px-5 py-5">
          <pre className="text-sm text-white/75 whitespace-pre-wrap leading-relaxed font-sans break-words">
            {content}
          </pre>
        </div>

        {/* Character count */}
        <div className="px-5 pb-3 flex justify-end">
          <span className="text-xs text-white/20">
            {content.length} characters
          </span>
        </div>
      </div>

      {/* Toast notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            className="absolute top-3 right-3 z-50 flex items-center gap-2 px-3 py-2 rounded-lg bg-green-500/90 text-white text-xs font-medium shadow-xl backdrop-blur"
          >
            <Check className="w-3 h-3" />
            Copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
