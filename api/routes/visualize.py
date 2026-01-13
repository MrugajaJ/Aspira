# api/routes/visualize.py
from fastapi import APIRouter, HTTPException
from api.schemas import JobSearchRequest, VisualizationResponse
from utils.visualizer import create_salary_plot, create_location_plot
from utils.job_search import search_jobs

router = APIRouter()

@router.post("/", response_model=VisualizationResponse)
async def visualize_jobs(req: JobSearchRequest):
    try:
        jobs = search_jobs(req.role, req.location)
        if not jobs:
            return {"salary_distribution": "", "location_distribution": ""}
        
        return {
            "salary_distribution": create_salary_plot(jobs),
            "location_distribution": create_location_plot(jobs)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Visualization failed: {str(e)}")