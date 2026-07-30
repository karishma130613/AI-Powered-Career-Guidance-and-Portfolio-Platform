import axios from "axios";
import type {
  DashboardStats,
  Document,
  SearchResult,
  ChatMessage,
  RelationshipGraph,
  TimelineEvent,
  UploadResponse,
} from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
});

// Use mock data only if explicitly enabled via environment variable
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_DOCUMENTS: Document[] = [
  {
    id: "doc-1",
    filename: "python_certificate.pdf",
    original_filename: "Python Programming Certificate.pdf",
    category: "Certifications",
    file_type: "pdf",
    file_size: 245000,
    upload_date: "2024-01-15",
    summary: "Python programming certification from Coursera covering data structures, algorithms, and OOP.",
    skills: ["Python", "Data Structures", "Algorithms", "OOP"],
    organizations: ["Coursera", "University of Michigan"],
    dates_mentioned: ["2024-01-15"],
    achievements: ["Completed with Distinction"],
    confidence_score: 0.94,
    file_path: "/uploads/python_certificate.pdf",
  },
  {
    id: "doc-2",
    filename: "aws_certificate.pdf",
    original_filename: "AWS Cloud Practitioner Certificate.pdf",
    category: "Certifications",
    file_type: "pdf",
    file_size: 312000,
    upload_date: "2024-03-20",
    summary: "AWS Cloud Practitioner certification demonstrating foundational cloud computing knowledge.",
    skills: ["AWS", "Cloud Computing", "DevOps", "S3", "EC2"],
    organizations: ["Amazon Web Services"],
    dates_mentioned: ["2024-03-20"],
    achievements: ["Certified"],
    confidence_score: 0.97,
    file_path: "/uploads/aws_certificate.pdf",
  },
  {
    id: "doc-3",
    filename: "ml_fundamentals.pdf",
    original_filename: "Machine Learning Fundamentals.pdf",
    category: "Certifications",
    file_type: "pdf",
    file_size: 198000,
    upload_date: "2024-05-10",
    summary: "Machine learning course certificate covering supervised/unsupervised learning, neural networks.",
    skills: ["Machine Learning", "Neural Networks", "Python", "TensorFlow", "scikit-learn"],
    organizations: ["Fast.ai", "Kaggle"],
    dates_mentioned: ["2024-05-10"],
    achievements: ["Top 10% completion"],
    confidence_score: 0.91,
    file_path: "/uploads/ml_fundamentals.pdf",
  },
  {
    id: "doc-4",
    filename: "ai_resume_analyzer.pdf",
    original_filename: "AI Resume Analyzer Project Report.pdf",
    category: "Projects",
    file_type: "pdf",
    file_size: 567000,
    upload_date: "2024-06-01",
    summary: "Project report for an AI-powered resume analyzer using NLP and BERT transformers.",
    skills: ["Python", "NLP", "BERT", "FastAPI", "React", "Machine Learning"],
    organizations: ["GitHub", "Personal"],
    dates_mentioned: ["2024-06-01"],
    achievements: ["500+ GitHub stars", "Featured on HackerNews"],
    confidence_score: 0.89,
    file_path: "/uploads/ai_resume_analyzer.pdf",
  },
  {
    id: "doc-5",
    filename: "smart_portfolio_search.pdf",
    original_filename: "Smart Portfolio Search System.pdf",
    category: "Projects",
    file_type: "pdf",
    file_size: 423000,
    upload_date: "2024-07-15",
    summary: "Semantic search system for portfolio documents using sentence transformers and ChromaDB.",
    skills: ["Python", "ChromaDB", "Sentence Transformers", "Vector Search", "FastAPI"],
    organizations: ["Personal"],
    dates_mentioned: ["2024-07-15"],
    achievements: ["Production deployed"],
    confidence_score: 0.92,
    file_path: "/uploads/smart_portfolio_search.pdf",
  },
  {
    id: "doc-6",
    filename: "nlp_career_assistant.pdf",
    original_filename: "NLP Career Assistant.pdf",
    category: "Projects",
    file_type: "pdf",
    file_size: 389000,
    upload_date: "2024-08-20",
    summary: "NLP-powered career assistant using RAG architecture for intelligent document Q&A.",
    skills: ["NLP", "RAG", "LangChain", "OpenAI", "Python", "React"],
    organizations: ["Personal", "Open Source"],
    dates_mentioned: ["2024-08-20"],
    achievements: ["Open sourced"],
    confidence_score: 0.88,
    file_path: "/uploads/nlp_career_assistant.pdf",
  },
  {
    id: "doc-7",
    filename: "google_internship.pdf",
    original_filename: "Google SWE Internship Offer Letter.pdf",
    category: "Internships",
    file_type: "pdf",
    file_size: 156000,
    upload_date: "2024-09-01",
    summary: "Software Engineering Internship offer letter from Google Mountain View campus.",
    skills: ["Software Engineering", "C++", "Go", "Distributed Systems"],
    organizations: ["Google", "Alphabet"],
    dates_mentioned: ["2024-09-01", "2024-12-01"],
    achievements: ["Converted to full-time offer"],
    confidence_score: 0.96,
    file_path: "/uploads/google_internship.pdf",
  },
  {
    id: "doc-8",
    filename: "resume_2024.pdf",
    original_filename: "Alex Johnson - Resume 2024.pdf",
    category: "Resumes",
    file_type: "pdf",
    file_size: 134000,
    upload_date: "2024-10-05",
    summary: "Professional resume highlighting 3 years of ML/AI experience and multiple certifications.",
    skills: ["Python", "Machine Learning", "React", "FastAPI", "AWS", "Leadership"],
    organizations: ["Google", "Coursera", "GitHub"],
    dates_mentioned: ["2024-10-05"],
    achievements: ["5+ projects", "3 internships"],
    confidence_score: 0.99,
    file_path: "/uploads/resume_2024.pdf",
  },
];

const MOCK_STATS: DashboardStats = {
  total_documents: 42,
  skills_detected: 18,
  certifications: 7,
  projects: 9,
  internships: 3,
  achievements: 5,
  recent_uploads: MOCK_DOCUMENTS.slice(0, 4),
  category_breakdown: [
    { category: "Projects", count: 9, percentage: 21 },
    { category: "Certifications", count: 7, percentage: 17 },
    { category: "Skills", count: 8, percentage: 19 },
    { category: "Internships", count: 3, percentage: 7 },
    { category: "Achievements", count: 5, percentage: 12 },
    { category: "Academics", count: 6, percentage: 14 },
    { category: "Resumes", count: 4, percentage: 10 },
  ],
  skill_distribution: [
    { skill: "Python", count: 12 },
    { skill: "Machine Learning", count: 9 },
    { skill: "React", count: 7 },
    { skill: "AWS", count: 6 },
    { skill: "FastAPI", count: 5 },
    { skill: "NLP", count: 5 },
    { skill: "TensorFlow", count: 4 },
    { skill: "Docker", count: 3 },
  ],
};

const MOCK_GRAPH: RelationshipGraph = {
  nodes: [
    { id: "n1", label: "Python Certificate", type: "document", category: "Certifications" },
    { id: "n2", label: "ML Fundamentals", type: "document", category: "Certifications" },
    { id: "n3", label: "AI Resume Analyzer", type: "document", category: "Projects" },
    { id: "n4", label: "Google Internship", type: "document", category: "Internships" },
    { id: "n5", label: "Python", type: "skill" },
    { id: "n6", label: "Machine Learning", type: "skill" },
    { id: "n7", label: "NLP", type: "skill" },
    { id: "n8", label: "Google", type: "organization" },
    { id: "n9", label: "Smart Portfolio", type: "document", category: "Projects" },
    { id: "n10", label: "Resume 2024", type: "document", category: "Resumes" },
    { id: "n11", label: "AWS Certificate", type: "document", category: "Certifications" },
    { id: "n12", label: "AWS", type: "skill" },
  ],
  links: [
    { source: "n1", target: "n5", type: "teaches", strength: 0.9 },
    { source: "n2", target: "n6", type: "teaches", strength: 0.95 },
    { source: "n2", target: "n5", type: "requires", strength: 0.8 },
    { source: "n3", target: "n7", type: "uses", strength: 0.9 },
    { source: "n3", target: "n5", type: "uses", strength: 0.85 },
    { source: "n3", target: "n6", type: "uses", strength: 0.88 },
    { source: "n4", target: "n8", type: "at", strength: 1.0 },
    { source: "n4", target: "n5", type: "requires", strength: 0.7 },
    { source: "n9", target: "n6", type: "uses", strength: 0.85 },
    { source: "n11", target: "n12", type: "certifies", strength: 0.95 },
    { source: "n10", target: "n5", type: "mentions", strength: 0.9 },
    { source: "n10", target: "n12", type: "mentions", strength: 0.8 },
    { source: "n1", target: "n3", type: "enabled", strength: 0.7 },
    { source: "n2", target: "n3", type: "enabled", strength: 0.85 },
  ],
};

const MOCK_TIMELINE: TimelineEvent[] = [
  {
    id: "t1",
    date: "2024-01-15",
    title: "Python Programming Certificate",
    description: "Completed Python programming certification with distinction from Coursera.",
    category: "Certifications",
    document_id: "doc-1",
    skills: ["Python", "Data Structures", "OOP"],
  },
  {
    id: "t2",
    date: "2024-03-20",
    title: "AWS Cloud Practitioner",
    description: "Earned AWS Cloud Practitioner certification, demonstrating cloud fundamentals.",
    category: "Certifications",
    document_id: "doc-2",
    skills: ["AWS", "Cloud Computing"],
  },
  {
    id: "t3",
    date: "2024-05-10",
    title: "ML Fundamentals Certification",
    description: "Completed machine learning fundamentals course, top 10% of participants.",
    category: "Certifications",
    document_id: "doc-3",
    skills: ["Machine Learning", "TensorFlow"],
  },
  {
    id: "t4",
    date: "2024-06-01",
    title: "AI Resume Analyzer",
    description: "Built and launched AI Resume Analyzer, gained 500+ GitHub stars.",
    category: "Projects",
    document_id: "doc-4",
    skills: ["Python", "NLP", "BERT"],
  },
  {
    id: "t5",
    date: "2024-07-15",
    title: "Smart Portfolio Search",
    description: "Deployed semantic search system for portfolio documents.",
    category: "Projects",
    document_id: "doc-5",
    skills: ["ChromaDB", "Vector Search"],
  },
  {
    id: "t6",
    date: "2024-09-01",
    title: "Google SWE Internship",
    description: "Joined Google as Software Engineering Intern at Mountain View campus.",
    category: "Internships",
    document_id: "doc-7",
    skills: ["Software Engineering", "Go", "C++"],
  },
  {
    id: "t7",
    date: "2024-10-05",
    title: "Updated Resume 2024",
    description: "Updated professional resume with all recent achievements and experiences.",
    category: "Resumes",
    document_id: "doc-8",
    skills: ["Python", "Machine Learning", "React"],
  },
];

// ─── API Functions ─────────────────────────────────────────────────────────────

export async function getDashboardStats(): Promise<DashboardStats> {
  if (USE_MOCK) return new Promise((r) => setTimeout(() => r(MOCK_STATS), 600));
  const { data } = await api.get("/api/stats");
  return data;
}

export async function getDocuments(category?: string): Promise<Document[]> {
  if (USE_MOCK) {
    return new Promise((r) =>
      setTimeout(() => {
        const docs = category
          ? MOCK_DOCUMENTS.filter((d) => d.category === category)
          : MOCK_DOCUMENTS;
        r(docs);
      }, 400)
    );
  }
  const { data } = await api.get("/api/documents", { params: { category } });
  return data;
}

export async function uploadDocument(file: File): Promise<UploadResponse> {
  if (USE_MOCK) {
    return new Promise((r) =>
      setTimeout(() => {
        const mockDoc: Document = {
          id: `doc-${Date.now()}`,
          filename: file.name.toLowerCase().replace(/\s+/g, "_"),
          original_filename: file.name,
          category: "Projects",
          file_type: file.name.split(".").pop() || "pdf",
          file_size: file.size,
          upload_date: new Date().toISOString().split("T")[0],
          summary: `AI-analyzed document: ${file.name}. Contains professional information.`,
          skills: ["Python", "Machine Learning", "React"],
          organizations: ["Personal"],
          dates_mentioned: [new Date().toISOString().split("T")[0]],
          achievements: [],
          confidence_score: Math.random() * 0.2 + 0.8,
          file_path: `/uploads/${file.name}`,
        };
        r({ success: true, document: mockDoc, message: "Document processed successfully!" });
      }, 2000)
    );
  }
  const formData = new FormData();
  formData.append("file", file);
  const { data } = await api.post("/api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function searchDocuments(query: string): Promise<SearchResult[]> {
  if (USE_MOCK) {
    return new Promise((r) =>
      setTimeout(() => {
        const lower = query.toLowerCase();
        const results = MOCK_DOCUMENTS.filter(
          (d) =>
            d.original_filename.toLowerCase().includes(lower) ||
            d.summary.toLowerCase().includes(lower) ||
            d.skills.some((s) => s.toLowerCase().includes(lower)) ||
            d.category.toLowerCase().includes(lower)
        ).map((doc) => ({
          document: doc,
          score: Math.random() * 0.3 + 0.7,
          snippet: doc.summary.slice(0, 120) + "...",
        }));
        r(results);
      }, 500)
    );
  }
  const { data } = await api.post("/api/search", { query });
  return data;
}

export async function chatWithAssistant(
  message: string,
  history: ChatMessage[]
): Promise<ChatMessage> {
  if (USE_MOCK) {
    return new Promise((r) =>
      setTimeout(() => {
        const responses: Record<string, string> = {
          certificate: "I found 3 certificates in your portfolio: **Python Programming** (Coursera, Jan 2024), **AWS Cloud Practitioner** (Amazon, Mar 2024), and **ML Fundamentals** (Fast.ai, May 2024).",
          project: "You have 9 projects in your portfolio. The most recent ones are: **AI Resume Analyzer** (Jun 2024) with 500+ GitHub stars, **Smart Portfolio Search** (Jul 2024), and **NLP Career Assistant** (Aug 2024).",
          resume: "Your latest resume is **Alex Johnson - Resume 2024.pdf** (uploaded Oct 2024). It highlights 3 years of ML/AI experience, 5 major projects, and 3 internships.",
          skill: "Your top skills detected across all documents are: **Python** (12 docs), **Machine Learning** (9 docs), **React** (7 docs), **AWS** (6 docs), **FastAPI** (5 docs), and **NLP** (5 docs).",
          intern: "I found 1 internship document: **Google SWE Internship** (Sep–Dec 2024) at Google Mountain View. The offer was converted to a full-time position!",
        };
        const lower = message.toLowerCase();
        let response =
          "I can help you find information from your documents! Try asking about certificates, projects, skills, internships, or your resume.";
        for (const [key, val] of Object.entries(responses)) {
          if (lower.includes(key)) {
            response = val;
            break;
          }
        }
        r({
          id: `msg-${Date.now()}`,
          role: "assistant",
          content: response,
          sources: MOCK_DOCUMENTS.slice(0, 2),
          timestamp: new Date().toISOString(),
        });
      }, 1200)
    );
  }
  const { data } = await api.post("/api/chat", { message, history });
  return data;
}

export async function getRelationshipGraph(): Promise<RelationshipGraph> {
  if (USE_MOCK) return new Promise((r) => setTimeout(() => r(MOCK_GRAPH), 600));
  const { data } = await api.get("/api/relationships");
  return data;
}

export async function getTimeline(): Promise<TimelineEvent[]> {
  if (USE_MOCK) return new Promise((r) => setTimeout(() => r(MOCK_TIMELINE), 400));
  const { data } = await api.get("/api/timeline");
  return data;
}

export async function deleteDocument(id: string): Promise<void> {
  if (USE_MOCK) return new Promise((r) => setTimeout(r, 300));
  await api.delete(`/api/documents/${id}`);
}
