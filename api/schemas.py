# api/schemas.py
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid

class QueryRequest(BaseModel):
    query: str = Field(..., min_length=1)
    session_id: Optional[str] = Field(default=None, description="Session ID for conversation context")

class JobSearchRequest(BaseModel):
    role: str = Field(..., min_length=1)
    location: str = Field(..., min_length=1)

class VisualizeRequest(BaseModel):
    role: str = Field(..., min_length=1)

class CareerSuggestion(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    location: str
    salary: str
    description: str
    education: str = "Not specified"
    skills: List[str] = ["Not specified"]
    growthPotential: str = "Not specified"

class VisualizationResponse(BaseModel):
    salary_distribution: str
    location_distribution: str

class CareerAnalysisResponse(BaseModel):
    guidance: str  # New field for detailed career guidance
    suggestions: List[CareerSuggestion]
    locationData: List[dict] = Field(default_factory=list, alias="location_data")
    salaryDistribution: List[dict] = Field(default_factory=list, alias="salary_distribution")
    session_id: str = Field(description="Session ID for this conversation")