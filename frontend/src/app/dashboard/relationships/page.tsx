"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { GitBranch, Info, Loader2, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { getRelationshipGraph } from "@/lib/api";
import type { RelationshipGraph, RelationshipNode } from "@/lib/types";
import { getCategoryColor } from "@/lib/utils";

const NODE_COLORS: Record<string, string> = {
  document: "#2563EB",
  skill: "#14B8A6",
  organization: "#F59E0B",
  category: "#7C3AED",
};

const LEGEND = [
  { type: "document", label: "Document", color: "#2563EB" },
  { type: "skill", label: "Skill", color: "#14B8A6" },
  { type: "organization", label: "Organization", color: "#F59E0B" },
];

export default function RelationshipsPage() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [graph, setGraph] = useState<RelationshipGraph | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<RelationshipNode | null>(null);
  const [zoom, setZoom] = useState(1);
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});

  useEffect(() => {
    getRelationshipGraph().then((data) => {
      setGraph(data);
      // Simple circular layout
      const nodePositions: Record<string, { x: number; y: number }> = {};
      const centerX = 400, centerY = 300;
      const radius = 220;
      data.nodes.forEach((node, i) => {
        const angle = (i / data.nodes.length) * 2 * Math.PI - Math.PI / 2;
        const r = node.type === "skill" ? radius * 0.6 : radius;
        nodePositions[node.id] = {
          x: centerX + r * Math.cos(angle),
          y: centerY + r * Math.sin(angle),
        };
      });
      setPositions(nodePositions);
      setLoading(false);
    });
  }, []);

  const getNodeColor = (node: RelationshipNode) =>
    node.type === "document" && node.category
      ? getCategoryColor(node.category)
      : NODE_COLORS[node.type] || "#6B7280";

  const getNodeRadius = (node: RelationshipNode) =>
    node.type === "document" ? 22 : node.type === "skill" ? 18 : 16;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <Loader2 size={32} className="text-primary animate-spin mx-auto mb-3" />
          <p className="text-muted text-sm">Building knowledge graph...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <GitBranch size={22} className="text-primary" />
            Relationship Graph
          </h1>
          <p className="text-muted text-sm mt-1">
            {graph?.nodes.length} nodes · {graph?.links.length} connections
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
            className="p-2 rounded-xl glass border border-border text-muted hover:text-foreground transition-colors"
          >
            <ZoomIn size={16} />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(z - 0.2, 0.4))}
            className="p-2 rounded-xl glass border border-border text-muted hover:text-foreground transition-colors"
          >
            <ZoomOut size={16} />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-2 rounded-xl glass border border-border text-muted hover:text-foreground transition-colors"
          >
            <Maximize2 size={16} />
          </button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Graph Canvas */}
        <motion.div
          className="lg:col-span-3 glass rounded-2xl border border-white/5 overflow-hidden relative"
          style={{ height: 520 }}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <svg
            ref={svgRef}
            width="100%"
            height="100%"
            viewBox="0 0 800 600"
            style={{ transform: `scale(${zoom})`, transformOrigin: "center", transition: "transform 0.3s" }}
          >
            {/* Background grid */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="800" height="600" fill="url(#grid)" />

            {/* Links */}
            {graph?.links.map((link, i) => {
              const src = positions[link.source as string];
              const tgt = positions[link.target as string];
              if (!src || !tgt) return null;
              return (
                <motion.line
                  key={i}
                  x1={src.x}
                  y1={src.y}
                  x2={tgt.x}
                  y2={tgt.y}
                  stroke={`rgba(37,99,235,${link.strength * 0.4})`}
                  strokeWidth={link.strength * 2}
                  strokeDasharray={link.type === "teaches" ? "none" : "4,4"}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: i * 0.05 }}
                />
              );
            })}

            {/* Nodes */}
            {graph?.nodes.map((node, i) => {
              const pos = positions[node.id];
              if (!pos) return null;
              const color = getNodeColor(node);
              const r = getNodeRadius(node);
              const isSelected = selected?.id === node.id;

              return (
                <motion.g
                  key={node.id}
                  transform={`translate(${pos.x},${pos.y})`}
                  onClick={() => setSelected(isSelected ? null : node)}
                  style={{ cursor: "pointer" }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.06, type: "spring" }}
                  whileHover={{ scale: 1.15 }}
                >
                  {/* Glow ring for selected */}
                  {isSelected && (
                    <circle
                      r={r + 8}
                      fill="none"
                      stroke={color}
                      strokeWidth={2}
                      strokeOpacity={0.4}
                    />
                  )}
                  {/* Node circle */}
                  <circle
                    r={r}
                    fill={`${color}30`}
                    stroke={color}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  {/* Label */}
                  <text
                    textAnchor="middle"
                    dy={r + 14}
                    fill="#94A3B8"
                    fontSize={10}
                    fontFamily="Inter, sans-serif"
                    fontWeight={isSelected ? "600" : "400"}
                  >
                    {node.label.length > 16 ? node.label.slice(0, 14) + "…" : node.label}
                  </text>
                  {/* Type indicator */}
                  <text
                    textAnchor="middle"
                    dy={5}
                    fill={color}
                    fontSize={9}
                    fontFamily="Inter, sans-serif"
                    fontWeight="600"
                  >
                    {node.type === "document" ? "📄" : node.type === "skill" ? "⚡" : "🏢"}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </motion.div>

        {/* Sidebar */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Legend */}
          <div className="glass rounded-2xl p-4 border border-white/5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Legend</h3>
            <div className="space-y-2.5">
              {LEGEND.map((item) => (
                <div key={item.type} className="flex items-center gap-2.5">
                  <div
                    className="w-4 h-4 rounded-full border-2 flex-shrink-0"
                    style={{ background: `${item.color}25`, borderColor: item.color }}
                  />
                  <span className="text-xs text-muted">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Node Info */}
          {selected ? (
            <div className="glass rounded-2xl p-4 border border-white/5">
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Info size={14} className="text-primary" />
                Node Details
              </h3>
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-muted">Label</p>
                  <p className="text-sm text-foreground font-medium">{selected.label}</p>
                </div>
                <div>
                  <p className="text-xs text-muted">Type</p>
                  <span
                    className="text-xs px-2 py-0.5 rounded-md font-medium capitalize"
                    style={{
                      background: `${getNodeColor(selected)}15`,
                      color: getNodeColor(selected),
                    }}
                  >
                    {selected.type}
                  </span>
                </div>
                {selected.category && (
                  <div>
                    <p className="text-xs text-muted">Category</p>
                    <p className="text-sm text-foreground">{selected.category}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-muted">Connections</p>
                  <p className="text-sm text-foreground font-medium">
                    {graph?.links.filter(
                      (l) => l.source === selected.id || l.target === selected.id
                    ).length || 0} links
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass rounded-2xl p-4 border border-white/5 text-center">
              <GitBranch size={24} className="text-muted mx-auto mb-2 opacity-40" />
              <p className="text-xs text-muted">Click any node to see details</p>
            </div>
          )}

          {/* Stats */}
          <div className="glass rounded-2xl p-4 border border-white/5">
            <h3 className="text-sm font-semibold text-foreground mb-3">Graph Stats</h3>
            <div className="space-y-2">
              {[
                { label: "Total Nodes", value: graph?.nodes.length },
                { label: "Documents", value: graph?.nodes.filter((n) => n.type === "document").length },
                { label: "Skills", value: graph?.nodes.filter((n) => n.type === "skill").length },
                { label: "Organizations", value: graph?.nodes.filter((n) => n.type === "organization").length },
                { label: "Connections", value: graph?.links.length },
              ].map((stat) => (
                <div key={stat.label} className="flex justify-between text-xs">
                  <span className="text-muted">{stat.label}</span>
                  <span className="text-foreground font-semibold">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
