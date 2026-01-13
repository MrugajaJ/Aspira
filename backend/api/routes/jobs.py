from fastapi import APIRouter, HTTPException
from backend.api.schemas import JobSearchRequest
from backend.utils.job_search import search_jobs
from backend.utils.database import get_job_searches_collection
from backend.utils.db_models import JobSearchDocument
from datetime import datetime

router = APIRouter()

@router.post("/", response_model=dict)
async def get_jobs(req: JobSearchRequest):
    try:
        jobs = search_jobs(req.role, req.location)
        
        # Save job search to MongoDB (if connected)
        try:
            collection = get_job_searches_collection()
            if collection is not None:
                try:
                    search_doc = JobSearchDocument(
                        role=req.role,
                        location=req.location,
                        timestamp=datetime.utcnow(),
                        jobs_found=len(jobs),
                        jobs_data=jobs[:10]  # Store first 10 jobs only to save space
                    )
                    await collection.insert_one(search_doc.model_dump())
                    print(f"💾 Saved job search to database: {req.role} in {req.location}")
                except Exception as insert_err:
                    print(f"⚠️  Failed to insert job search document: {insert_err}")
        except Exception as db_error:
            print(f"⚠️  Failed to access job_searches collection: {db_error}")
            # Continue without failing the request
        
        return {"results": jobs}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Job search failed: {str(e)}")
