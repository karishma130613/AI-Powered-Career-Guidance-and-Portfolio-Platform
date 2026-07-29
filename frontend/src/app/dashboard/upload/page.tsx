"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import {
  Upload, FileText, File, Image, X, CheckCircle,
  Loader2, AlertCircle, Sparkles, Brain, Zap
} from "lucide-react";
import { uploadDocument } from "@/lib/api";
import type { Document } from "@/lib/types";
import { formatFileSize, getCategoryColor, SUPPORTED_FORMATS } from "@/lib/utils";
import Button from "@/components/ui/Button";

interface UploadFile {
  id: string;
  file: File;
  status: "pending" | "uploading" | "success" | "error";
  progress: number;
  result?: Document;
  error?: string;
}

function FileIcon({ type }: { type: string }) {
  if (type.includes("pdf")) return <FileText size={20} className="text-red-400" />;
  if (type.includes("image")) return <Image size={20} className="text-green-400" />;
  if (type.includes("word")) return <File size={20} className="text-blue-400" />;
  return <File size={20} className="text-muted" />;
}

export default function UploadPage() {
  const [files, setFiles] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const onDrop = useCallback((accepted: File[]) => {
    const newFiles = accepted.map((f) => ({
      id: `${f.name}-${Date.now()}-${Math.random()}`,
      file: f,
      status: "pending" as const,
      progress: 0,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "text/plain": [".txt"],
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
    },
    maxFiles: 10,
    maxSize: 50 * 1024 * 1024,
  });

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const uploadAll = async () => {
    const pending = files.filter((f) => f.status === "pending");
    if (!pending.length) return;
    setUploading(true);

    for (const uf of pending) {
      // Simulate progress
      setFiles((prev) =>
        prev.map((f) => f.id === uf.id ? { ...f, status: "uploading", progress: 10 } : f)
      );

      // Increment progress
      for (let p = 20; p <= 80; p += 20) {
        await new Promise((r) => setTimeout(r, 300));
        setFiles((prev) =>
          prev.map((f) => f.id === uf.id ? { ...f, progress: p } : f)
        );
      }

      try {
        const result = await uploadDocument(uf.file);
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uf.id ? { ...f, status: "success", progress: 100, result: result.document } : f
          )
        );
      } catch {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === uf.id ? { ...f, status: "error", error: "Upload failed. Please retry." } : f
          )
        );
      }
    }
    setUploading(false);
  };

  const pendingCount = files.filter((f) => f.status === "pending").length;
  const successCount = files.filter((f) => f.status === "success").length;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground mb-1">Upload Documents</h1>
        <p className="text-muted text-sm">
          Upload your certificates, resumes, projects, and more. AI will categorize and index everything.
        </p>
      </motion.div>

      {/* Dropzone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div
          {...getRootProps()}
          className={`relative border-2 border-dashed rounded-3xl p-12 text-center cursor-pointer transition-all duration-300 ${
            isDragActive
              ? "border-primary bg-primary/10 shadow-glow scale-[1.01]"
              : "border-border hover:border-primary/50 hover:bg-primary/5 glass"
          }`}
        >
          <input {...getInputProps()} />

          <motion.div
            className="flex flex-col items-center gap-4"
            animate={isDragActive ? { scale: 1.05 } : { scale: 1 }}
          >
            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                isDragActive
                  ? "bg-primary shadow-glow"
                  : "bg-surface-2 border border-border"
              }`}
            >
              <Upload size={28} className={isDragActive ? "text-white" : "text-muted"} />
            </div>

            {isDragActive ? (
              <div>
                <p className="text-lg font-semibold text-primary">Drop files here!</p>
                <p className="text-muted text-sm">Release to upload</p>
              </div>
            ) : (
              <div>
                <p className="text-lg font-semibold text-foreground mb-1">
                  Drag & drop your documents
                </p>
                <p className="text-muted text-sm mb-3">or click to browse files</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {["PDF", "DOCX", "TXT", "PNG", "JPG"].map((fmt) => (
                    <span
                      key={fmt}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
                <p className="text-muted/60 text-xs mt-3">Up to 10 files · Max 50MB each</p>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* File List */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-foreground text-sm">
                {files.length} file{files.length !== 1 ? "s" : ""} selected
                {successCount > 0 && (
                  <span className="ml-2 text-accent">· {successCount} processed</span>
                )}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setFiles([])}
                  className="text-xs text-muted hover:text-red-400 transition-colors"
                >
                  Clear all
                </button>
                {pendingCount > 0 && (
                  <Button
                    variant="gradient"
                    size="sm"
                    loading={uploading}
                    onClick={uploadAll}
                  >
                    {!uploading && <><Sparkles size={13} /> Process {pendingCount} file{pendingCount !== 1 ? "s" : ""}</>}
                  </Button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              {files.map((uf) => (
                <motion.div
                  key={uf.id}
                  className="glass rounded-2xl p-4 border border-white/5"
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border flex items-center justify-center flex-shrink-0">
                      <FileIcon type={uf.file.type} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{uf.file.name}</div>
                      <div className="text-xs text-muted">{formatFileSize(uf.file.size)}</div>

                      {/* Progress bar */}
                      {uf.status === "uploading" && (
                        <div className="mt-2 h-1 bg-surface-2 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-primary rounded-full"
                            initial={{ width: "0%" }}
                            animate={{ width: `${uf.progress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {uf.status === "pending" && (
                        <span className="text-xs text-muted px-2 py-1 rounded-lg bg-surface-2">Pending</span>
                      )}
                      {uf.status === "uploading" && (
                        <div className="flex items-center gap-1.5 text-xs text-primary">
                          <Loader2 size={13} className="animate-spin" />
                          <span>Processing...</span>
                        </div>
                      )}
                      {uf.status === "success" && (
                        <div className="flex items-center gap-1.5 text-xs text-accent">
                          <CheckCircle size={13} />
                          <span>Done</span>
                        </div>
                      )}
                      {uf.status === "error" && (
                        <div className="flex items-center gap-1.5 text-xs text-red-400">
                          <AlertCircle size={13} />
                          <span>Failed</span>
                        </div>
                      )}

                      {uf.status === "pending" && (
                        <button
                          onClick={() => removeFile(uf.id)}
                          className="text-muted hover:text-red-400 transition-colors p-1"
                        >
                          <X size={15} />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Result metadata */}
                  {uf.status === "success" && uf.result && (
                    <motion.div
                      className="mt-4 pt-4 border-t border-border space-y-3"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                    >
                      <div className="flex items-center gap-2">
                        <Brain size={13} className="text-primary" />
                        <span className="text-xs font-semibold text-foreground">AI Analysis Results</span>
                        <span
                          className="ml-auto text-xs px-2 py-0.5 rounded-md font-medium"
                          style={{
                            background: `${getCategoryColor(uf.result.category)}15`,
                            color: getCategoryColor(uf.result.category),
                          }}
                        >
                          {uf.result.category}
                        </span>
                      </div>
                      <p className="text-xs text-muted leading-relaxed">{uf.result.summary}</p>
                      <div className="flex flex-wrap gap-1.5">
                        <span className="text-xs text-muted mr-1">Skills:</span>
                        {uf.result.skills.slice(0, 5).map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded-md text-xs bg-accent/10 text-accent border border-accent/20">
                            {s}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <Zap size={11} className="text-accent" />
                        <span>Confidence: <strong className="text-foreground">{Math.round(uf.result.confidence_score * 100)}%</strong></span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state */}
      {files.length === 0 && (
        <motion.div
          className="grid grid-cols-3 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {[
            { icon: FileText, label: "Certificates & Awards", color: "#7C3AED" },
            { icon: File, label: "Resumes & CVs", color: "#2563EB" },
            { icon: Brain, label: "Project Reports", color: "#14B8A6" },
          ].map((item) => (
            <div key={item.label} className="glass rounded-xl p-4 text-center border border-white/5">
              <div
                className="w-10 h-10 rounded-xl mx-auto flex items-center justify-center mb-3"
                style={{ background: `${item.color}20` }}
              >
                <item.icon size={18} style={{ color: item.color }} />
              </div>
              <p className="text-xs text-muted">{item.label}</p>
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
