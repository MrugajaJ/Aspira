from fastapi import APIRouter, HTTPException
from backend.api.schemas import QueryRequest, CareerAnalysisResponse
from backend.utils.process import process_query
from backend.utils.database import get_career_queries_collection, get_conversation_history_collection
from backend.utils.db_models import CareerQueryDocument
from datetime import datetime
import uuid

router = APIRouter()

@router.post("/", response_model=CareerAnalysisResponse)
async def chat(req: QueryRequest):
    try:
        # Generate or use existing session ID
        session_id = req.session_id or str(uuid.uuid4())
        
        # Retrieve conversation history for this session
        conversation_history = []
        try:
            history_collection = get_conversation_history_collection()
            if history_collection is not None:
                try:
                    # Get last 10 messages from this session
                    cursor = history_collection.find(
                        {"session_id": session_id}
                    ).sort("timestamp", 1).limit(10)
                    history_docs = await cursor.to_list(length=10)
                    
                    # Format for AI (alternating user/assistant messages)
                    for doc in history_docs:
                        conversation_history.append({
                            "role": doc["role"],
                            "content": doc["content"]
                        })
                    
                    if conversation_history:
                        print(f"🧠 Retrieved {len(conversation_history)} messages from conversation history")
                except Exception as cursor_err:
                    print(f"⚠️  Failed to fetch history documents: {cursor_err}")
        except Exception as hist_error:
            print(f"⚠️  Failed to retrieve conversation history: {hist_error}")
        
        parts = req.query.split(" in ")
        role = parts[0].strip()
        location = parts[1].strip() if len(parts) > 1 else None

        # Pass conversation history to process_query
        result = process_query(req.query, location, conversation_history=conversation_history)
        suggestions = [
            {
                "id": str(i + 1),
                "title": job["title"],
                "location": job["location"],
                "salary": job["salary"],
                "description": job["description"],
                "education": "Not specified",
                "skills": ["Not specified"],
                "growthPotential": "Not specified"
            }
            for i, job in enumerate(result["career_suggestions"])
        ]
        location_data = [{"location": job["location"], "count": 1} for job in result["career_suggestions"]]
        salary_distribution = [
            {"range": job["salary"], "count": 1}
            for job in result["career_suggestions"]
            if job["salary"] != "Not available"
        ]
        
        # Save current conversation to history
        try:
            history_collection = get_conversation_history_collection()
            if history_collection is not None:
                try:
                    # Save user message
                    await history_collection.insert_one({
                        "session_id": session_id,
                        "role": "user",
                        "content": req.query,
                        "timestamp": datetime.utcnow()
                    })
                    
                    # Save assistant response
                    await history_collection.insert_one({
                        "session_id": session_id,
                        "role": "assistant",
                        "content": result["guidance"],
                        "timestamp": datetime.utcnow()
                    })
                    print(f"💬 Saved conversation to history (session: {session_id[:8]}...)")
                except Exception as insert_err:
                    print(f"⚠️  Failed to insert conversation documents: {insert_err}")
        except Exception as hist_error:
            print(f"⚠️  Failed to save conversation history: {hist_error}")
        
        # Save query to MongoDB (if connected)
        try:
            collection = get_career_queries_collection()
            if collection is not None:
                try:
                    query_doc = CareerQueryDocument(
                        query=req.query,
                        location=location,
                        timestamp=datetime.utcnow(),
                        guidance=result["guidance"],
                        suggestions_count=len(suggestions),
                        session_id=session_id
                    )
                    await collection.insert_one(query_doc.model_dump())
                    print(f"💾 Saved query to database: {req.query}")
                except Exception as insert_err:
                    print(f"⚠️  Failed to insert query document: {insert_err}")
        except Exception as db_error:
            print(f"⚠️  Failed to access database collection: {db_error}")
            # Continue without failing the request
        
        return {
            "guidance": result["guidance"],
            "suggestions": suggestions,
            "location_data": location_data,
            "salary_distribution": salary_distribution,
            "session_id": session_id
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Query processing failed: {str(e)}")
