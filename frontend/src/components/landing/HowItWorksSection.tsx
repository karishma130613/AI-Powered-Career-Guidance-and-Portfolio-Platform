"use client";

import { motion } from "framer-motion";
import { Upload, Brain, GitBranch, Search, ArrowRight, CheckCircle } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Upload,
    title: "Upload",
    description:
      "Drag and drop your certificates, resumes, project reports, and internship letters. We accept PDF, DOCX, and images.",
    color: "#2563EB",
    details: ["Batch upload", "Multiple formats", "Instant processing"],
  },
  {
    step: "02",
    icon: Brain,
    title: "AI Understands",
    description:
      "Our AI extracts skills, organizations, dates, achievements, and key information from every document automatically.",
    color: "#7C3AED",
    details: ["Named Entity Recognition", "Skill extraction", "Date detection"],
  },
  {
    step: "03",
    icon: GitBranch,
    title: "AI Connects",
    description:
      "Build a knowledge graph across all your experiences — connecting certifications to skills to projects to career paths.",
    color: "#14B8A6",
    details: ["Knowledge graph", "Relationship mapping", "Career path analysis"],
  },
  {
    step: "04",
    icon: Search,
    title: "Retrieve Instantly",
    description:
      "Ask questions in plain English and get the exact document. Search semantically, not just by filename.",
    color: "#F59E0B",
    details: ["Semantic search", "Natural language", "Instant results"],
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-sm text-primary font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Simple Process
          </motion.div>
          <motion.h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            How Pathfolio AI{" "}
            <span className="gradient-text">works</span>
          </motion.h2>
          <motion.p
            className="text-muted text-base sm:text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            From raw files to intelligent portfolio in four simple steps.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 mx-32"
            style={{ background: "linear-gradient(90deg, #2563EB, #7C3AED, #14B8A6, #F59E0B)" }}
          />

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                className="relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                {/* Step Card */}
                <div className="glass rounded-2xl p-6 border border-white/5 card-hover h-full">
                  {/* Step number + icon */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center"
                        style={{
                          background: `${step.color}20`,
                          border: `2px solid ${step.color}40`,
                        }}
                      >
                        <step.icon size={24} style={{ color: step.color }} />
                      </div>
                      {/* Step number badge */}
                      <div
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                        style={{ background: step.color }}
                      >
                        {i + 1}
                      </div>
                    </div>
                    {i < steps.length - 1 && (
                      <ArrowRight size={16} className="text-muted hidden lg:block flex-shrink-0" />
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted text-sm leading-relaxed mb-4">{step.description}</p>

                  {/* Details */}
                  <ul className="space-y-2">
                    {step.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-xs text-muted">
                        <CheckCircle size={12} style={{ color: step.color }} />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
