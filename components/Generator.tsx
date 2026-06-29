"use client";

import { useState, useRef, useCallback, useEffect, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  User,
  Building2,
  Mail,
  Linkedin,
  RefreshCw,
  Hash,
  ChevronDown,
} from "lucide-react";
import { GeneratedOutput } from "@/lib/openrouter";
import Loading from "./Loading";
import OutputCard from "./OutputCard";

const purposes = ["Job", "Internship", "Networking", "Sales", "Freelance", "Startup", "Other"];
const tones = ["Professional", "Friendly", "Confident", "Persuasive"];
const lengths = ["Short", "Medium", "Long"];

interface FormData {
  yourName: string;
  yourRole: string;
  recipientName: string;
  recipientCompany: string;
  recipientRole: string;
  purpose: string;
  tone: string;
  length: string;
  additionalContext: string;
}

const defaultForm: FormData = {
  yourName: "",
  yourRole: "",
  recipientName: "",
  recipientCompany: "",
  recipientRole: "",
  purpose: "Job",
  tone: "Professional",
  length: "Medium",
  additionalContext: "",
};

function InputField({
  label,
  name,
  value,
  onChange,
  placeholder,
  icon: Icon,
  required = true,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  icon: React.ElementType;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-white/40 uppercase tracking-wider">
        {label} {required && <span className="text-blue-400">*</span>}
      </label>
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
        <input
          type="text"
          name={name}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/20 text-sm focus:bg-white/[0.06] focus:border-blue-500/50 transition-all"
        />
      </div>
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-white/40 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white/90 text-sm focus:bg-white/[0.06] focus:border-blue-500/50 transition-all cursor-pointer"
        >
          {options.map((o) => (
            <option key={o} value={o} className="bg-[#111] text-white">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25 pointer-events-none" />
      </div>
    </div>
  );
}

function ToggleGroup({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-white/40 uppercase tracking-wider">
        {label}
      </label>
      <div className="flex gap-2 flex-wrap">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              value === o
                ? "bg-gradient-to-r from-blue-600/80 to-violet-600/80 text-white border border-blue-500/40 shadow-lg shadow-blue-500/10"
                : "bg-white/[0.04] border border-white/[0.08] text-white/50 hover:text-white/80 hover:bg-white/[0.07]"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Generator() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<GeneratedOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [charCount, setCharCount] = useState(0);
  const resultsRef = useRef<HTMLDivElement>(null);

  const set = (key: keyof FormData) => (value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const validate = () => {
    const required: (keyof FormData)[] = [
      "yourName", "yourRole", "recipientName",
      "recipientCompany", "recipientRole",
    ];
    return required.every((k) => form[k].trim().length > 0);
  };

  const generate = useCallback(async () => {
    if (!validate()) {
      setError("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    setError(null);
    setOutput(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          purpose: form.purpose,
          tone: form.tone,
          length: form.length,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data);

      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  useEffect(() => {
    setCharCount(form.additionalContext.length);
  }, [form.additionalContext]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      generate();
    }
  };

  return (
    <section id="generator" className="relative py-24 px-6">
      {/* BG accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/6 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            AI Email Generator
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            Craft your outreach
          </h2>
          <p className="text-white/40 text-base">
            Fill in the details below and let AI do the heavy lifting.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass rounded-2xl border border-white/[0.08] p-6 md:p-8 space-y-6"
        >
          {/* Your info */}
          <div>
            <p className="text-xs text-white/25 font-semibold uppercase tracking-widest mb-4">
              About You
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Your Name"
                name="yourName"
                value={form.yourName}
                onChange={set("yourName")}
                placeholder="Alex Johnson"
                icon={User}
              />
              <InputField
                label="Your Role"
                name="yourRole"
                value={form.yourRole}
                onChange={set("yourRole")}
                placeholder="Software Engineer"
                icon={Hash}
              />
            </div>
          </div>

          <div className="border-t border-white/[0.05]" />

          {/* Recipient info */}
          <div>
            <p className="text-xs text-white/25 font-semibold uppercase tracking-widest mb-4">
              Recipient
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label="Recipient Name"
                name="recipientName"
                value={form.recipientName}
                onChange={set("recipientName")}
                placeholder="Sarah Chen"
                icon={User}
              />
              <InputField
                label="Recipient Company"
                name="recipientCompany"
                value={form.recipientCompany}
                onChange={set("recipientCompany")}
                placeholder="Stripe"
                icon={Building2}
              />
              <InputField
                label="Recipient Role"
                name="recipientRole"
                value={form.recipientRole}
                onChange={set("recipientRole")}
                placeholder="Engineering Manager"
                icon={Hash}
              />
              <SelectField
                label="Purpose"
                value={form.purpose}
                onChange={set("purpose")}
                options={purposes}
              />
            </div>
          </div>

          <div className="border-t border-white/[0.05]" />

          {/* Style */}
          <div className="space-y-5">
            <p className="text-xs text-white/25 font-semibold uppercase tracking-widest">
              Style
            </p>
            <ToggleGroup
              label="Tone"
              value={form.tone}
              onChange={set("tone")}
              options={tones}
            />
            <ToggleGroup
              label="Length"
              value={form.length}
              onChange={set("length")}
              options={lengths}
            />
          </div>

          <div className="border-t border-white/[0.05]" />

          {/* Additional context */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-white/40 uppercase tracking-wider">
                Additional Context
              </label>
              <span
                className={`text-xs ${charCount > 800 ? "text-amber-400" : "text-white/25"}`}
              >
                {charCount}/1000
              </span>
            </div>
            <textarea
              value={form.additionalContext}
              onChange={(e) => {
                if (e.target.value.length <= 1000) set("additionalContext")(e.target.value);
              }}
              onKeyDown={handleKeyDown}
              rows={4}
              maxLength={1000}
              placeholder="Add anything that will help personalize the emails — recent news about the company, a shared connection, specific achievements, why this role excites you... (Ctrl+Enter to generate)"
              className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white placeholder:text-white/20 text-sm focus:bg-white/[0.06] focus:border-blue-500/50 transition-all resize-none leading-relaxed"
            />
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-start gap-3 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
              >
                <span className="mt-0.5">⚠️</span>
                <span>{error}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Generate button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={generate}
            disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-base bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-xl shadow-blue-500/20 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <RefreshCw className="w-4.5 h-4.5" />
                </motion.div>
                Generating your emails...
              </>
            ) : (
              <>
                <Sparkles className="w-4.5 h-4.5" />
                Generate Emails
                <span className="ml-auto text-xs font-normal text-white/40 hidden sm:block">
                  ⌘ + Enter
                </span>
              </>
            )}
          </motion.button>
        </motion.div>

        {/* Results */}
        <div ref={resultsRef} className="mt-10">
          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Loading />
              </motion.div>
            )}

            {output && !loading && (
              <motion.div
                key="output"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between px-1 mb-6">
                  <div>
                    <h3 className="font-semibold text-white text-lg">
                      Your outreach kit is ready ✨
                    </h3>
                    <p className="text-sm text-white/40 mt-0.5">
                      4 pieces crafted for {form.recipientName} at{" "}
                      {form.recipientCompany}
                    </p>
                  </div>
                  <button
                    onClick={generate}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass glass-hover text-white/60 hover:text-white text-sm font-medium border border-white/[0.08] transition-all"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Regenerate
                  </button>
                </div>

                <OutputCard
                  title="Subject Line"
                  content={output.subjectLine}
                  icon={Hash}
                  iconColor="text-amber-300"
                  gradient="from-amber-500/30 to-orange-600/20"
                  delay={0}
                  onRegenerate={generate}
                  isRegenerating={loading}
                />
                <OutputCard
                  title="Cold Email"
                  content={output.coldEmail}
                  icon={Mail}
                  iconColor="text-blue-300"
                  gradient="from-blue-500/30 to-blue-700/20"
                  delay={0.08}
                  onRegenerate={generate}
                  isRegenerating={loading}
                />
                <OutputCard
                  title="LinkedIn Message"
                  content={output.linkedinMessage}
                  icon={Linkedin}
                  iconColor="text-sky-300"
                  gradient="from-sky-500/30 to-sky-700/20"
                  delay={0.16}
                  onRegenerate={generate}
                  isRegenerating={loading}
                />
                <OutputCard
                  title="Follow-up Email"
                  content={output.followUpEmail}
                  icon={RefreshCw}
                  iconColor="text-violet-300"
                  gradient="from-violet-500/30 to-violet-700/20"
                  delay={0.24}
                  onRegenerate={generate}
                  isRegenerating={loading}
                />
              </motion.div>
            )}

            {!loading && !output && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center gap-4 py-16 text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                  <Mail className="w-7 h-7 text-white/20" />
                </div>
                <div>
                  <p className="text-white/40 font-medium mb-1">
                    Your outreach will appear here
                  </p>
                  <p className="text-white/20 text-sm">
                    Fill in the form above and click Generate
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
