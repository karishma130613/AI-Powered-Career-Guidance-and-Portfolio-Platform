"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Search, FileText, Award, Folder, ArrowRight, Sparkles } from "lucide-react";

const demos = [
  {
    query: "Show all my certificates",
    results: [
      { name: "Python Programming Certificate", category: "Certifications", org: "Coursera", icon: Award, color: "#7C3AED" },
      { name: "AWS Cloud Practitioner", category: "Certifications", org: "Amazon", icon: Award, color: "#F59E0B" },
      { name: "Machine Learning Fundamentals", category: "Certifications", org: "Fast.ai", icon: Award, color: "#14B8A6" },
    ],
  },
  {
    query: "Show my AI projects",
    results: [
      { name: "AI Resume Analyzer", category: "Projects", org: "GitHub", icon: Folder, color: "#2563EB" },
      { name: "Smart Portfolio Search System", category: "Projects", org: "Personal", icon: Folder, color: "#2563EB" },
      { name: "NLP Career Assistant", category: "Projects", org: "Open Source", icon: Folder, color: "#2563EB" },
    ],
  },
  {
    query: "Find my internship documents",
    results: [
      { name: "Google SWE Internship Offer", category: "Internships", org: "Google", icon: FileText, color: "#10B981" },
      { name: "Microsoft Intern Report", category: "Internships", org: "Microsoft", icon: FileText, color: "#10B981" },
      { name: "Startup Internship Letter", category: "Internships", org: "TechCorp", icon: FileText, color: "#10B981" },
    ],
  },
];

export default function DemoPreviewSection() {
  const [activeDemo, setActiveDemo] = useState(0);

  return (
    <section id="demo" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-surface/30" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(20,184,166,0.5), transparent)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 text-sm text-accent font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles size={14} />
            See It In Action
          </motion.div>
          <motion.h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Search your portfolio in{" "}
            <span className="gradient-text">plain English</span>
          </motion.h2>
          <motion.p
            className="text-muted text-base sm:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            No folders, no filenames, no guessing. Just ask and get your exact documents.
          </motion.p>
        </div>

        <motion.div
          className="glass rounded-3xl overflow-hidden border border-white/5 shadow-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          {/* Query Tabs */}
          <div className="border-b border-border p-3 sm:p-4 flex gap-2 sm:gap-3 flex-wrap">
            {demos.map((demo, i) => (
              <button
                key={i}
                onClick={() => setActiveDemo(i)}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  activeDemo === i
                    ? "bg-primary text-white shadow-glow"
                    : "text-muted hover:text-foreground hover:bg-surface-2"
                }`}
              >
                <Search size={14} />
                {demo.query}
              </button>
            ))}
          </div>

          {/* Result Panel */}
          <div className="p-4 sm:p-6">
            {/* Search bar display */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6 p-4 rounded-xl bg-surface-2 border border-border">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                <Search size={16} className="text-primary" />
              </div>
              <span className="text-foreground font-medium flex-1">{demos[activeDemo].query}</span>
              <span className="text-xs text-accent font-medium px-2.5 py-1 rounded-lg bg-accent/10">
                {demos[activeDemo].results.length} results
              </span>
            </div>

            {/* Results */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDemo}
                className="space-y-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {demos[activeDemo].results.map((result, i) => (
                  <motion.div
                    key={result.name}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-xl glass-light border border-white/5 hover:border-primary/30 transition-all duration-200 cursor-pointer group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${result.color}20`, border: `1px solid ${result.color}30` }}
                    >
                      <result.icon size={18} style={{ color: result.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground text-sm">{result.name}</div>
                      <div className="text-xs text-muted">{result.category} · {result.org}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className="text-xs px-2.5 py-1 rounded-lg font-medium"
                        style={{ background: `${result.color}15`, color: result.color }}
                      >
                        {result.category}
                      </span>
                      <ArrowRight size={16} className="text-muted group-hover:text-primary transition-colors" />
                    </div>
                  </motion.div>
                ))}

                {/* AI confidence */}
                <div className="flex items-center gap-2 mt-4 text-xs text-muted">
                  <div className="w-4 h-4 rounded-full bg-gradient-primary flex items-center justify-center">
                    <Sparkles size={8} className="text-white" />
                  </div>
                  <span>AI matched with <strong className="text-accent">97.3% confidence</strong> using semantic search</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
