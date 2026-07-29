"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FileText, Zap, Award, Folder, Briefcase, Trophy,
  TrendingUp, Upload, Search, ArrowRight, Clock
} from "lucide-react";
import { getDashboardStats } from "@/lib/api";
import type { DashboardStats } from "@/lib/types";
import { getCategoryColor, formatDate, formatFileSize } from "@/lib/utils";
import Link from "next/link";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie
} from "recharts";

const statCards = [
  { key: "total_documents", label: "Total Documents", icon: FileText, color: "#2563EB" },
  { key: "skills_detected", label: "Skills Detected", icon: Zap, color: "#14B8A6" },
  { key: "certifications", label: "Certifications", icon: Award, color: "#7C3AED" },
  { key: "projects", label: "Projects", icon: Folder, color: "#F59E0B" },
  { key: "internships", label: "Internships", icon: Briefcase, color: "#10B981" },
  { key: "achievements", label: "Achievements", icon: Trophy, color: "#EF4444" },
];

function AnimatedCounter({ value, delay = 0 }: { value: number; delay?: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      const duration = 1200;
      const steps = 40;
      const increment = value / steps;
      let current = 0;
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return <>{count}</>;
}

export default function DashboardHome() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then((data) => {
      setStats(data);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl p-5 h-28 shimmer" />
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-2xl h-72 shimmer" />
          <div className="glass rounded-2xl h-72 shimmer" />
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Good evening, <span className="gradient-text">Alex</span> 👋
          </h1>
          <p className="text-muted text-sm mt-1">Here&apos;s your portfolio overview</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/upload">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-primary text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-glow">
              <Upload size={15} />
              Upload Docs
            </button>
          </Link>
          <Link href="/dashboard/assistant">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-border text-sm text-muted hover:text-foreground transition-colors">
              <Search size={15} />
              Search
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card, i) => {
          const value = stats[card.key as keyof DashboardStats] as number;
          return (
            <motion.div
              key={card.key}
              className="glass rounded-2xl p-5 border border-white/5 card-hover relative overflow-hidden group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at top left, ${card.color}10 0%, transparent 60%)` }}
              />
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${card.color}20`, border: `1px solid ${card.color}30` }}
              >
                <card.icon size={17} style={{ color: card.color }} />
              </div>
              <div className="text-2xl font-bold text-foreground">
                <AnimatedCounter value={value} delay={i * 80} />
              </div>
              <div className="text-xs text-muted mt-1">{card.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Skill Distribution Bar Chart */}
        <motion.div
          className="lg:col-span-2 glass rounded-2xl p-6 border border-white/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-foreground">Skill Distribution</h2>
              <p className="text-xs text-muted">Document frequency per skill</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-accent">
              <TrendingUp size={14} />
              <span>+3 this week</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stats.skill_distribution} barSize={28}>
              <XAxis
                dataKey="skill"
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#64748B", fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#111827",
                  border: "1px solid #1E293B",
                  borderRadius: "10px",
                  color: "#F8FAFC",
                  fontSize: "12px",
                }}
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {stats.skill_distribution.map((_, i) => (
                  <Cell
                    key={i}
                    fill={`hsl(${210 + i * 20}, 70%, 55%)`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Breakdown Pie */}
        <motion.div
          className="glass rounded-2xl p-6 border border-white/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="font-semibold text-foreground mb-1">Categories</h2>
          <p className="text-xs text-muted mb-4">Document breakdown</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={stats.category_breakdown}
                dataKey="count"
                nameKey="category"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                strokeWidth={0}
              >
                {stats.category_breakdown.map((entry, i) => (
                  <Cell key={i} fill={getCategoryColor(entry.category)} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#111827",
                  border: "1px solid #1E293B",
                  borderRadius: "10px",
                  color: "#F8FAFC",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {stats.category_breakdown.slice(0, 4).map((cat) => (
              <div key={cat.category} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: getCategoryColor(cat.category) }}
                  />
                  <span className="text-muted">{cat.category}</span>
                </div>
                <span className="text-foreground font-medium">{cat.count}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Recent Uploads */}
      <motion.div
        className="glass rounded-2xl p-6 border border-white/5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold text-foreground">Recent Uploads</h2>
            <p className="text-xs text-muted">Your latest documents</p>
          </div>
          <Link
            href="/dashboard/documents"
            className="flex items-center gap-1 text-xs text-primary hover:text-primary-400 transition-colors"
          >
            View all <ArrowRight size={12} />
          </Link>
        </div>
        <div className="space-y-3">
          {stats.recent_uploads.map((doc, i) => (
            <motion.div
              key={doc.id}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-surface-2 transition-colors cursor-pointer group"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.07 }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `${getCategoryColor(doc.category)}20`,
                  border: `1px solid ${getCategoryColor(doc.category)}30`,
                }}
              >
                <FileText size={15} style={{ color: getCategoryColor(doc.category) }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground truncate">{doc.original_filename}</div>
                <div className="text-xs text-muted flex items-center gap-2">
                  <Clock size={10} />
                  {formatDate(doc.upload_date)} · {formatFileSize(doc.file_size)}
                </div>
              </div>
              <span
                className="text-xs px-2.5 py-1 rounded-lg font-medium flex-shrink-0"
                style={{
                  background: `${getCategoryColor(doc.category)}15`,
                  color: getCategoryColor(doc.category),
                }}
              >
                {doc.category}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
