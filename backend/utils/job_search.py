import requests
from conf import ADZUNA_APP_ID, ADZUNA_APP_KEY, COUNTRY

# Issues:
# 1. Salary calculation can fail if data is missing
# 2. Limited error handling
# Improved version:
def search_jobs(query: str, location: str = None, results: int = 5) -> list:
    url = f"https://api.adzuna.com/v1/api/jobs/{COUNTRY}/search/1"
    params = {
        "app_id": ADZUNA_APP_ID,
        "app_key": ADZUNA_APP_KEY,
        "results_per_page": results,
        "what": query,
        "where": location if location else None,
        "content-type": "application/json"
    }

    try:
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        jobs = response.json().get("results", [])
        
        if not jobs:
            return []

        job_data = []
        for job in jobs:
            try:
                salary_min = float(job.get("salary_min", 0) or 0)
                salary_max = float(job.get("salary_max", 0) or 0)
                salary = (
                    (salary_min + salary_max) / 2 
                    if job.get("salary_is_predicted", "0") == "1" and salary_min > 0 
                    else "Not available"
                )
                
                job_data.append({
                    "title": job.get("title", "N/A"),
                    "location": job.get("location", {}).get("display_name", "N/A"),
                    "salary": salary
                })
            except (ValueError, TypeError):
                continue
                
        return job_data
    except requests.exceptions.RequestException:
        return []
