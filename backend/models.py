from sqlalchemy import Column, String, Integer, Float, Text, create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
import os

DB_URL = "sqlite:///./metadata.db"
engine = create_engine(DB_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class DocumentModel(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True, index=True)
    filename = Column(String, index=True)
    original_filename = Column(String)
    category = Column(String, index=True)
    file_type = Column(String)
    file_size = Column(Integer)
    upload_date = Column(String)
    summary = Column(Text)
    skills = Column(Text)  # JSON-encoded array
    organizations = Column(Text)  # JSON-encoded array
    dates_mentioned = Column(Text)  # JSON-encoded array
    achievements = Column(Text)  # JSON-encoded array
    confidence_score = Column(Float)
    file_path = Column(String)

Base.metadata.create_engine(bind=engine)
