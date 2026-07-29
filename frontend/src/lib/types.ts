// Types for Pathfolio AI

export interface Document {
  id: string;
  filename: string;
  original_filename: string;
  category: string;
  file_type: string;
  file_size: number;
  upload_date: string;
  summary: string;
  skills: string[];
  organizations: string[];
  dates_mentioned: string[];
  achievements: string[];
  confidence_score: number;
  file_path: string;
}

export interface DashboardStats {
  total_documents: number;
  skills_detected: number;
  certifications: number;
  projects: number;
  internships: number;
  achievements: number;
  recent_uploads: Document[];
  category_breakdown: CategoryBreakdown[];
  skill_distribution: SkillData[];
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  percentage: number;
}

export interface SkillData {
  skill: string;
  count: number;
}

export interface SearchResult {
  document: Document;
  score: number;
  snippet: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Document[];
  timestamp: string;
}

export interface RelationshipNode {
  id: string;
  label: string;
  type: "document" | "skill" | "organization" | "category";
  category?: string;
  size?: number;
}

export interface RelationshipLink {
  source: string;
  target: string;
  type: string;
  strength: number;
}

export interface RelationshipGraph {
  nodes: RelationshipNode[];
  links: RelationshipLink[];
}

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  category: string;
  document_id: string;
  skills: string[];
}

export interface UploadResponse {
  success: boolean;
  document: Document;
  message: string;
}

export interface ApiError {
  detail: string;
  status: number;
}
