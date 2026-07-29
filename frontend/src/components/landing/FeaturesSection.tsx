"use client";

import { motion } from "framer-motion";
import {
  Upload, Brain, GitBranch, Clock, Search, MessageSquare,
  Sparkles, Zap, Award, Briefcase
} from "lucide-react";
import Card from "@/components/ui/Card";

const features = [
  {
    icon: Upload,
    title: "AI Document Upload",
    description:
      "Upload PDFs, DOCX, images, resumes, and certificates. Our AI instantly processes and understands the content.",
    color: "#2563EB",
    gradient: "from-blue-600/20 to-blue-800/5",
    tags: ["PDF", "DOCX", "PNG", "JPG"],
  },
  {
    icon: Brain,
    title: "Automatic Categorization",
    description:
      "AI classifies documents into Projects, Skills, Certifications, Internships, Achievements, Academics, and Resumes.",
    color: "#7C3AED",
    gradient: "from-violet-600/20 to-violet-800/5",
    tags: ["Projects", "Skills", "Certs"],
  },
  {
    icon: GitBranch,
    title: "Relationship Intelligence",
    description:
      "Connect certifications → skills → projects → internships → career paths in an intelligent knowledge graph.",
    color: "#14B8A6",
    gradient: "from-teal-600/20 to-teal-800/5",
    tags: ["Knowledge Graph", "NetworkX"],
  },
  {
    icon: Clock,
    title: "Digital Growth Timeline",
    description:
      "Visualize your journey from first certification to latest portfolio project in a beautiful timeline.",
    color: "#F59E0B",
    gradient: "from-amber-600/20 to-amber-800/5",
    tags: ["Timeline", "Journey"],
  },
  {
    icon: Search,
    title: "Semantic Search",
    description:
      'Search naturally: "Show my AI projects", "Find internship docs", "Open my latest resume". Instant results.',
    color: "#EF4444",
    gradient: "from-red-600/20 to-red-800/5",
    tags: ["Semantic", "NLP", "Vector"],
  },
  {
    icon: MessageSquare,
    title: "AI Career Assistant",
    description:
      "Ask questions about your documents using RAG-based retrieval. Get instant, context-aware answers.",
    color: "#6366F1",
    gradient: "from-indigo-600/20 to-indigo-800/5",
    tags: ["RAG", "LLM", "Q&A"],
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-surface/50" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(37,99,235,0.5), transparent)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 text-sm text-accent font-medium mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Zap size={14} />
            Powerful Features
          </motion.div>
          <motion.h2
            className="font-display text-4xl sm:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Everything you need to{" "}
            <span className="gradient-text">own your career</span>
          </motion.h2>
          <motion.p
            className="text-muted text-lg max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            From raw files to an intelligent portfolio — Pathfolio AI handles everything automatically.
          </motion.p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={`relative glass rounded-2xl p-6 border border-white/5 card-hover overflow-hidden group`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${feature.color}20`,
                    border: `1px solid ${feature.color}30`,
                  }}
                >
                  <feature.icon size={22} style={{ color: feature.color }} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{feature.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{
                        background: `${feature.color}15`,
                        color: feature.color,
                        border: `1px solid ${feature.color}20`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
