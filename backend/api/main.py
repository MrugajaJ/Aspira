from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.api.routes import chat, jobs, visualize, history
from backend.utils.database import connect_to_mongodb, close_mongodb_connection

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "http://localhost:8081"],  # Vite ports
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    """Initialize database connection on app startup."""
    await connect_to_mongodb()


@app.on_event("shutdown")
async def shutdown_event():
    """Close database connection on app shutdown."""
    await close_mongodb_connection()


@app.get("/")
async def root():
    return {"message": "Welcome to the Career Explorer API. Use /docs for API documentation."}

app.include_router(chat.router, prefix="/chat")
app.include_router(jobs.router, prefix="/jobs")
app.include_router(visualize.router, prefix="/visualize")
app.include_router(history.router, prefix="/history", tags=["History"])
app.include_router(jobs.router, prefix="/jobs")
app.include_router(visualize.router, prefix="/visualize")
