"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Brain, ArrowRight, Play, Sparkles, Upload, Search, GitBranch, Clock } from "lucide-react";
import Button from "@/components/ui/Button";

const mockDashboardItems = [
  { icon: Upload, label: "AI Categorization", value: "Certificate → Skills", color: "#2563EB" },
  { icon: GitBranch, label: "Relationships", value: "12 connections found", color: "#7C3AED" },
  { icon: Clock, label: "Timeline", value: "Jan 2024 → Present", color: "#14B8A6" },
  { icon: Search, label: "Semantic Search", value: "Show my AI projects", color: "#F59E0B" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-bg pt-20 sm:pt-24 lg:pt-16">
      {/* Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 -left-20 w-96 h-96 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)" }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-5"
          style={{ background: "radial-gradient(circle, rgba(20,184,166,0.5) 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <div>
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 text-sm text-primary font-medium mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles size={14} className="text-accent" />
              <span>AI-Powered Document Intelligence</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold leading-[1.1] mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Stop Organizing{" "}
              <span className="gradient-text">Files.</span>
              <br />
              Start Building{" "}
              <span className="gradient-text">Your Story.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-base sm:text-lg text-muted leading-relaxed mb-8 sm:mb-10 max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Upload certificates, resumes, projects, and internship documents. Pathfolio AI automatically{" "}
              <span className="text-foreground font-medium">understands, organizes, connects,</span> and retrieves everything for you.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-10 sm:mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link href="/dashboard">
                <Button variant="gradient" size="xl" className="group">
                  Get Started
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="#demo">
                <Button variant="outline" size="xl" className="group">
                  <Play size={16} className="text-primary" />
                  Watch Demo
                </Button>
              </a>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 sm:gap-6 text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["AJ", "SK", "MP", "RL"].map((initials, i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center text-xs font-bold text-white border-2 border-background"
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <span>2,400+ students & professionals</span>
              </div>
              <div className="flex items-center gap-1 text-yellow-400">
                {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                <span className="text-muted ml-1">4.9/5</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Animated Dashboard Mockup */}
          <motion.div
            className="relative w-full max-w-xl mx-auto lg:mx-0"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative float">
              {/* Main Card */}
              <div className="glass rounded-3xl p-4 sm:p-6 shadow-card border border-white/5">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <Brain size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Pathfolio AI</div>
                    <div className="text-xs text-accent flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      Processing 3 documents...
                    </div>
                  </div>
                  <div className="ml-auto flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                </div>

                {/* Feature Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {mockDashboardItems.map((item, i) => (
                    <motion.div
                      key={i}
                      className="glass-light rounded-xl p-4 border border-white/5"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                        style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}
                      >
                        <item.icon size={16} style={{ color: item.color }} />
                      </div>
                      <div className="text-xs text-muted mb-1">{item.label}</div>
                      <div className="text-xs font-semibold text-foreground">{item.value}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-muted mb-2">
                    <span>AI Processing</span>
                    <span>78%</span>
                  </div>
                  <div className="h-1.5 bg-surface-2 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-primary rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: "78%" }}
                      transition={{ duration: 1.5, delay: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Recent Upload */}
                <div className="mt-4 p-3 rounded-xl bg-primary/10 border border-primary/20">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                      <Upload size={14} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">AWS_Certificate.pdf</div>
                      <div className="text-xs text-accent">✓ Categorized as Certification</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                className="absolute -top-3 right-2 sm:-top-4 sm:-right-4 px-3 py-2 rounded-xl glass border border-accent/30 text-xs font-semibold text-accent shadow-glow-teal"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                🤖 42 docs organized
              </motion.div>
              <motion.div
                className="absolute -bottom-3 left-2 sm:-bottom-4 sm:-left-4 px-3 py-2 rounded-xl glass border border-secondary/30 text-xs font-semibold text-secondary shadow-glow-purple"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                🔗 18 skills detected
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted text-xs"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span>Scroll to explore</span>
        <div className="w-px h-8 bg-gradient-to-b from-muted to-transparent" />
      </motion.div>
    </section>
  );
}
