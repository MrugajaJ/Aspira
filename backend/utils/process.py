from backend.utils.job_search import search_jobs
from backend.utils.groq_handler import get_groq_response
from backend.utils.visualizer import create_salary_plot, create_location_plot
from typing import Optional, List, Dict
import logging

logging.basicConfig(level=logging.INFO)

def process_query(query: str, location: str = None, conversation_history: Optional[List[Dict[str, str]]] = None):
    """
    Process a career query with optional conversation history for context.
    
    Args:
        query: The user's query
        location: Optional location filter
        conversation_history: Previous conversation messages for context
    """
    logging.info(f"Processing query: {query}, location: {location}")
    
    # Get detailed guidance from Groq with conversation context
    guidance = get_groq_response(query, conversation_history=conversation_history)
    logging.info("Guidance received from Groq")

    # Extract role for job search (simple parsing, adjust as needed)
    role = query.split(" in ")[0].strip() if " in " in query else query
    
    jobs = search_jobs(role, location)
    logging.info(f"Jobs found: {len(jobs)}")
    if not jobs:
        return {
            "guidance": guidance,
            "career_suggestions": [{"title": "No relevant jobs found.", "location": "", "salary": "", "description": ""}],
            "visualizations": {"salary_distribution": "", "location_distribution": ""}
        }

    career_suggestions = []
    for job in jobs:
        # Use job title for a brief description (optional, can skip if guidance covers it)
        description = get_groq_response(job["title"]) if job["title"] != "No relevant jobs found." else ""
        career_suggestions.append({
            "title": job["title"],
            "location": job["location"],
            "salary": str(job["salary"]),
            "description": description
        })

    return {
        "guidance": guidance,
        "career_suggestions": career_suggestions,
        "visualizations": {
            "salary_distribution": create_salary_plot(jobs),
            "location_distribution": create_location_plot(jobs)
        }
    }
