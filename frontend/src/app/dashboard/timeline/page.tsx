"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Award, Folder, Briefcase, FileText, Zap, Filter } from "lucide-react";
import { getTimeline } from "@/lib/api";
import type { TimelineEvent } from "@/lib/types";
import { getCategoryColor, formatDate, CATEGORIES } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Certifications: Award,
  Projects: Folder,
  Internships: Briefcase,
  Resumes: FileText,
  Academics: Zap,
  Achievements: Award,
  Skills: Zap,
  Other: FileText,
};

export default function TimelinePage() {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [filtered, setFiltered] = useState<TimelineEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    getTimeline().then((data) => {
      setEvents(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  const categories = ["All", ...Array.from(new Set(events.map((e) => e.category)))];

  const handleFilter = (cat: string) => {
    setActiveFilter(cat);
    setFiltered(cat === "All" ? events : events.filter((e) => e.category === cat));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Clock size={22} className="text-primary" />
          Growth Timeline
        </h1>
        <p className="text-muted text-sm mt-1">Your career journey from start to now</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        className="flex items-center gap-2 flex-wrap"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Filter size={14} className="text-muted" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              activeFilter === cat
                ? "bg-primary text-white shadow-glow"
                : "text-muted hover:text-foreground border border-border hover:border-border-light"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Timeline */}
      {loading ? (
        <div className="space-y-6 pl-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl h-28 shimmer" />
          ))}
        </div>
      ) : (
        <div className="relative pl-6 space-y-0">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-30 ml-5" />

          {filtered.map((event, i) => {
            const Icon = CATEGORY_ICONS[event.category] || FileText;
            const color = getCategoryColor(event.category);
            const isLast = i === filtered.length - 1;

            return (
              <motion.div
                key={event.id}
                className="relative flex gap-6 pb-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                {/* Timeline dot */}
                <div className="flex-shrink-0 relative z-10 -ml-6">
                  <motion.div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border-2"
                    style={{
                      background: `${color}20`,
                      borderColor: color,
                    }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.1 + 0.2, type: "spring" }}
                  >
                    <Icon size={16} style={{ color }} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className={`flex-1 glass rounded-2xl p-5 border border-white/5 card-hover mb-${isLast ? "0" : "0"}`}>
                  {/* Date badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs px-2.5 py-1 rounded-lg font-medium"
                      style={{ background: `${color}15`, color }}
                    >
                      {event.category}
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Clock size={10} />
                      {formatDate(event.date)}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-foreground mb-2">{event.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-4">{event.description}</p>

                  {/* Skills */}
                  {event.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {event.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2 py-0.5 rounded-md text-xs bg-accent/10 text-accent border border-accent/20"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}

          {/* Start indicator */}
          {filtered.length > 0 && (
            <div className="relative flex gap-6 pl-0">
              <div className="flex-shrink-0 -ml-6 w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-muted" />
              </div>
              <div className="flex items-center text-xs text-muted italic pb-4">
                The beginning of your journey ✨
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
