"""
Database models/schemas for MongoDB documents.
"""
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime


class CareerQueryDocument(BaseModel):
    """Schema for career query documents stored in MongoDB."""
    query: str
    location: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    guidance: str
    suggestions_count: int = 0
    session_id: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "query": "data analyst in Chicago",
                "location": "Chicago",
                "timestamp": "2025-10-15T10:30:00",
                "guidance": "Career guidance text...",
                "suggestions_count": 5,
                "session_id": "abc123"
            }
        }


class JobSearchDocument(BaseModel):
    """Schema for job search documents stored in MongoDB."""
    role: str
    location: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    jobs_found: int = 0
    jobs_data: List[Dict[str, Any]] = []
    session_id: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "role": "Data Analyst",
                "location": "Chicago",
                "timestamp": "2025-10-15T10:30:00",
                "jobs_found": 10,
                "jobs_data": [],
                "session_id": "abc123"
            }
        }


class UserSessionDocument(BaseModel):
    """Schema for user session tracking."""
    session_id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_activity: datetime = Field(default_factory=datetime.utcnow)
    queries_count: int = 0
    job_searches_count: int = 0
    user_agent: Optional[str] = None
    
    class Config:
        json_schema_extra = {
            "example": {
                "session_id": "abc123",
                "created_at": "2025-10-15T10:00:00",
                "last_activity": "2025-10-15T10:30:00",
                "queries_count": 3,
                "job_searches_count": 2,
                "user_agent": "Mozilla/5.0..."
            }
        }


class CareerSuggestionDocument(BaseModel):
    """Schema for individual career suggestions linked to queries."""
    query_id: str  # Reference to CareerQueryDocument
    title: str
    location: str
    salary: Optional[str] = None
    description: str
    education: str
    skills: List[str] = []
    growth_potential: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_schema_extra = {
            "example": {
                "query_id": "507f1f77bcf86cd799439011",
                "title": "Senior Data Analyst",
                "location": "Chicago, IL",
                "salary": "110000",
                "description": "Job description...",
                "education": "Bachelor's degree",
                "skills": ["Python", "SQL", "Tableau"],
                "growth_potential": "High",
                "timestamp": "2025-10-15T10:30:00"
            }
        }
