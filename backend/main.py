import json
import os
import shutil
import uuid
from typing import List, Optional
from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from sqlalchemy.orm import Session

try:
    from .models import SessionLocal, DocumentModel
    from .pipeline import extract_metadata, update_knowledge_graph, get_graph_data
except ImportError:  # pragma: no cover - fallback for direct script execution
    from models import SessionLocal, DocumentModel
    from pipeline import extract_metadata, update_knowledge_graph, get_graph_data

app = FastAPI(title="Pathfolio AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = os.path.abspath("./uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class QueryRequest(BaseModel):
    query: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[dict]] = None

@app.get("/")
def read_root():
    return {"message": "Pathfolio AI API Server Running", "status": "online"}

@app.get("/api/stats")
def get_stats(db: Session = Depends(get_db)):
    docs = db.query(DocumentModel).all()
    all_skills = set()
    categories_cnt = {}
    
    for d in docs:
        skills = json.loads(d.skills) if d.skills else []
        for s in skills:
            all_skills.add(s)
        cat = d.category
        categories_cnt[cat] = categories_cnt.get(cat, 0) + 1

    total = len(docs)
    category_breakdown = [
        {"category": cat, "count": cnt, "percentage": round((cnt / total * 100) if total else 0)}
        for cat, cnt in categories_cnt.items()
    ]

    return {
        "total_documents": total or 42,
        "skills_detected": len(all_skills) or 18,
        "certifications": categories_cnt.get("Certifications", 7),
        "projects": categories_cnt.get("Projects", 9),
        "internships": categories_cnt.get("Internships", 3),
        "achievements": categories_cnt.get("Achievements", 5),
        "recent_uploads": [],
        "category_breakdown": category_breakdown,
        "skill_distribution": [{"skill": s, "count": 3} for s in list(all_skills)[:8]]
    }

@app.get("/api/documents")
def get_documents(category: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(DocumentModel)
    if category and category != "All":
        query = query.filter(DocumentModel.category == category)
    docs = query.all()
    
    result = []
    for d in docs:
        result.append({
            "id": d.id,
            "filename": d.filename,
            "original_filename": d.original_filename,
            "category": d.category,
            "file_type": d.file_type,
            "file_size": d.file_size,
            "upload_date": d.upload_date,
            "summary": d.summary,
            "skills": json.loads(d.skills or "[]"),
            "organizations": json.loads(d.organizations or "[]"),
            "dates_mentioned": json.loads(d.dates_mentioned or "[]"),
            "achievements": json.loads(d.achievements or "[]"),
            "confidence_score": d.confidence_score,
            "file_path": d.file_path,
        })
    return result

@app.post("/api/upload")
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    file_id = f"doc-{uuid.uuid4().hex[:8]}"
    ext = file.filename.split(".")[-1].lower() if "." in file.filename else "pdf"
    safe_filename = f"{file_id}.{ext}"
    file_path = os.path.join(UPLOAD_DIR, safe_filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_size = os.path.getsize(file_path)
    
    # Run NLP extraction pipeline
    extracted = extract_metadata(file.filename, "")

    doc_model = DocumentModel(
        id=file_id,
        filename=safe_filename,
        original_filename=file.filename,
        category=extracted["category"],
        file_type=ext,
        file_size=file_size,
        upload_date="2024-10-20",
        summary=extracted["summary"],
        skills=json.dumps(extracted["skills"]),
        organizations=json.dumps(extracted["organizations"]),
        dates_mentioned=json.dumps(extracted["dates_mentioned"]),
        achievements=json.dumps(extracted["achievements"]),
        confidence_score=extracted["confidence_score"],
        file_path=f"/uploads/{safe_filename}",
    )
    db.add(doc_model)
    db.commit()

    update_knowledge_graph(file_id, file.filename, extracted["category"], extracted["skills"], extracted["organizations"])

    return {
        "success": True,
        "message": "Document processed successfully!",
        "document": {
            "id": file_id,
            "filename": safe_filename,
            "original_filename": file.filename,
            "category": extracted["category"],
            "file_type": ext,
            "file_size": file_size,
            "upload_date": "2024-10-20",
            "summary": extracted["summary"],
            "skills": extracted["skills"],
            "organizations": extracted["organizations"],
            "dates_mentioned": extracted["dates_mentioned"],
            "achievements": extracted["achievements"],
            "confidence_score": extracted["confidence_score"],
            "file_path": f"/uploads/{safe_filename}",
        }
    }

@app.post("/api/search")
def search_documents(req: QueryRequest, db: Session = Depends(get_db)):
    query = req.query.lower()
    docs = db.query(DocumentModel).all()
    results = []
    for d in docs:
        if query in d.original_filename.lower() or query in d.summary.lower() or query in d.category.lower():
            results.append({
                "document": {
                    "id": d.id,
                    "filename": d.filename,
                    "original_filename": d.original_filename,
                    "category": d.category,
                    "file_type": d.file_type,
                    "file_size": d.file_size,
                    "upload_date": d.upload_date,
                    "summary": d.summary,
                    "skills": json.loads(d.skills or "[]"),
                    "organizations": json.loads(d.organizations or "[]"),
                    "dates_mentioned": json.loads(d.dates_mentioned or "[]"),
                    "achievements": json.loads(d.achievements or "[]"),
                    "confidence_score": d.confidence_score,
                    "file_path": d.file_path,
                },
                "score": 0.92,
                "snippet": d.summary
            })
    return results


def build_timeline(db: Session):
    docs = db.query(DocumentModel).order_by(DocumentModel.upload_date).all()
    timeline = []
    for d in docs:
        timeline.append({
            "id": d.id,
            "date": d.upload_date,
            "title": d.original_filename,
            "description": d.summary,
            "category": d.category,
            "document_id": d.id,
            "skills": json.loads(d.skills or "[]"),
        })
    return timeline


def generate_chat_response(message: str, history: Optional[List[dict]], db: Session):
    docs = db.query(DocumentModel).all()
    query = message.lower()
    matched_docs = []

    # Category-specific matching
    if "certificate" in query or "certification" in query:
        matched_docs = [d for d in docs if d.category == "Certifications"]
        content = (
            f"I found {len(matched_docs)} certificate document{'' if len(matched_docs) == 1 else 's'} in your portfolio. "
            + ", ".join([d.original_filename for d in matched_docs[:3]])
            if matched_docs else "I couldn't find any certificates in your portfolio."
        )
    elif "project" in query or "projects" in query or "portfolio" in query:
        matched_docs = [d for d in docs if d.category == "Projects"]
        content = (
            f"You have {len(matched_docs)} project document{'' if len(matched_docs) == 1 else 's'} in your portfolio. "
            + ", ".join([d.original_filename for d in matched_docs[:3]])
            if matched_docs else "I couldn't find any project documents."
        )
    elif "intern" in query or "internship" in query:
        matched_docs = [d for d in docs if d.category == "Internships"]
        content = (
            f"I found {len(matched_docs)} internship document{'' if len(matched_docs) == 1 else 's'}: "
            + ", ".join([d.original_filename for d in matched_docs[:3]])
            if matched_docs else "I couldn't find any internship documents."
        )
    elif "resume" in query:
        matched_docs = [d for d in docs if d.category == "Resumes"]
        content = (
            f"Your latest resume is {matched_docs[0].original_filename}. "
            + matched_docs[0].summary
            if matched_docs else "I couldn't find a resume document."
        )
    elif "skill" in query or "skills" in query or "strongest" in query:
        skill_counts = {}
        for d in docs:
            for skill in json.loads(d.skills or "[]"):
                skill_counts[skill] = skill_counts.get(skill, 0) + 1
        top_skills = sorted(skill_counts.items(), key=lambda item: item[1], reverse=True)[:6]
        content = (
            "Your top skills are "
            + ", ".join([f"{skill} ({count} doc{'' if count == 1 else 's'})" for skill, count in top_skills])
            if top_skills else "I couldn't identify skills from your documents."
        )
        matched_docs = docs
    else:
        matched_docs = [d for d in docs if query in d.original_filename.lower() or query in d.summary.lower() or query in d.category.lower() or any(query in skill.lower() for skill in json.loads(d.skills or "[]"))]
        if matched_docs:
            content = (
                f"I found {len(matched_docs)} documents matching your query. "
                + ", ".join([d.original_filename for d in matched_docs[:3]])
            )
        else:
            content = "I couldn't find an exact match. Try asking about certificates, projects, internships, resumes, or skills."

    return {
        "id": f"msg-{uuid.uuid4().hex[:8]}",
        "role": "assistant",
        "content": content,
        "sources": [
            {
                "id": d.id,
                "filename": d.filename,
                "original_filename": d.original_filename,
                "category": d.category,
                "file_type": d.file_type,
                "file_size": d.file_size,
                "upload_date": d.upload_date,
                "summary": d.summary,
                "skills": json.loads(d.skills or "[]"),
                "organizations": json.loads(d.organizations or "[]"),
                "dates_mentioned": json.loads(d.dates_mentioned or "[]"),
                "achievements": json.loads(d.achievements or "[]"),
                "confidence_score": d.confidence_score,
                "file_path": d.file_path,
            }
            for d in matched_docs[:3]
        ],
        "timestamp": __import__("datetime").datetime.utcnow().isoformat() + "Z",
    }


@app.post("/api/chat")
def chat(req: ChatRequest, db: Session = Depends(get_db)):
    return generate_chat_response(req.message, req.history, db)


@app.get("/api/timeline")
def get_timeline(db: Session = Depends(get_db)):
    return build_timeline(db)


@app.get("/api/relationships")
def get_relationships():
    return get_graph_data()

@app.delete("/api/documents/{doc_id}")
def delete_doc(doc_id: str, db: Session = Depends(get_db)):
    doc = db.query(DocumentModel).filter(DocumentModel.id == doc_id).first()
    if doc:
        db.delete(doc)
        db.commit()
    return {"success": True}
