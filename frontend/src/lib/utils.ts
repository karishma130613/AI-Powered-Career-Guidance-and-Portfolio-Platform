import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Projects: "#2563EB",
    Skills: "#14B8A6",
    Certifications: "#7C3AED",
    Internships: "#F59E0B",
    Achievements: "#EF4444",
    Academics: "#10B981",
    Resumes: "#6366F1",
    Other: "#6B7280",
  };
  return colors[category] || colors.Other;
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    Projects: "Folder",
    Skills: "Zap",
    Certifications: "Award",
    Internships: "Briefcase",
    Achievements: "Trophy",
    Academics: "GraduationCap",
    Resumes: "FileText",
    Other: "File",
  };
  return icons[category] || "File";
}

export const CATEGORIES = [
  "Projects",
  "Skills",
  "Certifications",
  "Internships",
  "Achievements",
  "Academics",
  "Resumes",
  "Other",
];

export const SUPPORTED_FORMATS = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "image/png",
  "image/jpeg",
  "image/jpg",
];

export const DEMO_USER = {
  id: "demo-user",
  name: "Alex Johnson",
  email: "alex@pathfolio.ai",
  avatar: "AJ",
};
