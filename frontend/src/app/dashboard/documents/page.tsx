"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText, Search, Filter, Trash2, Eye, Clock, Zap, X, Download
} from "lucide-react";
import { getDocuments, deleteDocument } from "@/lib/api";
import type { Document } from "@/lib/types";
import { getCategoryColor, formatDate, formatFileSize, CATEGORIES } from "@/lib/utils";
import Modal from "@/components/ui/Modal";

export default function DocumentsPage() {
  const [docs, setDocs] = useState<Document[]>([]);
  const [filtered, setFiltered] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState<Document | null>(null);

  useEffect(() => {
    getDocuments().then((data) => {
      setDocs(data);
      setFiltered(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    let result = docs;
    if (activeCategory !== "All") {
      result = result.filter((d) => d.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (d) =>
          d.original_filename.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q) ||
          d.skills.some((s) => s.toLowerCase().includes(q))
      );
    }
    setFiltered(result);
  }, [search, activeCategory, docs]);

  const handleDelete = async (id: string) => {
    await deleteDocument(id);
    setDocs((prev) => prev.filter((d) => d.id !== id));
    setSelected(null);
  };

  const categories = ["All", ...CATEGORIES.filter((c) => docs.some((d) => d.category === c))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground">Documents</h1>
          <p className="text-muted text-sm">{docs.length} documents in your portfolio</p>
        </div>
      </motion.div>

      {/* Search + Filter */}
      <motion.div
        className="flex flex-col sm:flex-row gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            placeholder="Search documents, skills, or summaries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-surface-2 border border-border rounded-xl text-sm text-foreground placeholder-muted focus:outline-none focus:border-primary transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
            >
              <X size={14} />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={14} className="text-muted" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-primary text-white"
                  : "text-muted hover:text-foreground border border-border hover:border-border-light"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Documents Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="glass rounded-2xl h-44 shimmer" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <FileText size={40} className="text-muted mx-auto mb-4 opacity-30" />
          <p className="text-muted">No documents found</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filtered.map((doc, i) => (
              <motion.div
                key={doc.id}
                className="glass rounded-2xl p-5 border border-white/5 card-hover cursor-pointer group"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => setSelected(doc)}
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-xs px-2.5 py-1 rounded-lg font-medium"
                    style={{
                      background: `${getCategoryColor(doc.category)}15`,
                      color: getCategoryColor(doc.category),
                    }}
                  >
                    {doc.category}
                  </span>
                  <div
                    className="text-xs px-2 py-0.5 rounded-md text-muted bg-surface-2"
                  >
                    .{doc.file_type}
                  </div>
                </div>

                {/* Icon + Title */}
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${getCategoryColor(doc.category)}20`,
                      border: `1px solid ${getCategoryColor(doc.category)}30`,
                    }}
                  >
                    <FileText size={18} style={{ color: getCategoryColor(doc.category) }} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-foreground truncate leading-snug">
                      {doc.original_filename}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">{formatFileSize(doc.file_size)}</p>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs text-muted leading-relaxed mb-3 line-clamp-2">{doc.summary}</p>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {doc.skills.slice(0, 3).map((skill) => (
                    <span key={skill} className="px-1.5 py-0.5 rounded text-[10px] bg-accent/10 text-accent">
                      {skill}
                    </span>
                  ))}
                  {doc.skills.length > 3 && (
                    <span className="px-1.5 py-0.5 rounded text-[10px] text-muted bg-surface-2">
                      +{doc.skills.length - 3}
                    </span>
                  )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between text-xs text-muted pt-3 border-t border-border">
                  <div className="flex items-center gap-1">
                    <Clock size={10} />
                    {formatDate(doc.upload_date)}
                  </div>
                  <div className="flex items-center gap-1 text-accent">
                    <Zap size={10} />
                    {Math.round(doc.confidence_score * 100)}%
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Document Detail Modal */}
      <Modal
        isOpen={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.original_filename}
        size="lg"
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span
                className="text-sm px-3 py-1 rounded-lg font-medium"
                style={{
                  background: `${getCategoryColor(selected.category)}15`,
                  color: getCategoryColor(selected.category),
                }}
              >
                {selected.category}
              </span>
              <span className="text-xs text-muted">{formatFileSize(selected.file_size)}</span>
              <span className="text-xs text-muted">·</span>
              <span className="text-xs text-muted">{formatDate(selected.upload_date)}</span>
              <span className="ml-auto text-xs text-accent flex items-center gap-1">
                <Zap size={10} />
                {Math.round(selected.confidence_score * 100)}% confidence
              </span>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">AI Summary</h3>
              <p className="text-sm text-foreground leading-relaxed">{selected.summary}</p>
            </div>

            {selected.skills.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Skills Detected</h3>
                <div className="flex flex-wrap gap-2">
                  {selected.skills.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-lg text-xs bg-accent/10 text-accent border border-accent/20">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selected.organizations.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Organizations</h3>
                <div className="flex flex-wrap gap-2">
                  {selected.organizations.map((org) => (
                    <span key={org} className="px-2.5 py-1 rounded-lg text-xs bg-primary/10 text-primary border border-primary/20">
                      {org}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selected.achievements.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Achievements</h3>
                <ul className="space-y-1">
                  {selected.achievements.map((a) => (
                    <li key={a} className="text-sm text-muted flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex gap-3 pt-2 border-t border-border">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-2 text-muted hover:text-foreground text-sm transition-colors">
                <Download size={14} />
                Download
              </button>
              <button
                onClick={() => handleDelete(selected.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 text-sm transition-colors ml-auto"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
