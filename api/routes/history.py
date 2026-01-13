# api/routes/history.py
from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from utils.database import get_career_queries_collection, get_job_searches_collection, get_conversation_history_collection
from datetime import datetime, timedelta

router = APIRouter()


@router.get("/queries")
async def get_query_history(
    limit: int = Query(default=10, ge=1, le=100),
    skip: int = Query(default=0, ge=0)
):
    """
    Get recent career query history.
    
    - **limit**: Number of queries to return (1-100, default: 10)
    - **skip**: Number of queries to skip for pagination (default: 0)
    """
    try:
        collection = get_career_queries_collection()
        if not collection:
            return {"error": "Database not connected", "queries": []}
        
        # Get queries sorted by timestamp (most recent first)
        cursor = collection.find({}).sort("timestamp", -1).skip(skip).limit(limit)
        queries = await cursor.to_list(length=limit)
        
        # Convert ObjectId to string for JSON serialization
        for query in queries:
            query["_id"] = str(query["_id"])
        
        return {
            "queries": queries,
            "count": len(queries),
            "skip": skip,
            "limit": limit
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve query history: {str(e)}")


@router.get("/job-searches")
async def get_job_search_history(
    limit: int = Query(default=10, ge=1, le=100),
    skip: int = Query(default=0, ge=0)
):
    """
    Get recent job search history.
    
    - **limit**: Number of searches to return (1-100, default: 10)
    - **skip**: Number of searches to skip for pagination (default: 0)
    """
    try:
        collection = get_job_searches_collection()
        if not collection:
            return {"error": "Database not connected", "searches": []}
        
        # Get searches sorted by timestamp (most recent first)
        cursor = collection.find({}).sort("timestamp", -1).skip(skip).limit(limit)
        searches = await cursor.to_list(length=limit)
        
        # Convert ObjectId to string for JSON serialization
        for search in searches:
            search["_id"] = str(search["_id"])
        
        return {
            "searches": searches,
            "count": len(searches),
            "skip": skip,
            "limit": limit
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve job search history: {str(e)}")


@router.get("/stats")
async def get_statistics():
    """
    Get usage statistics from the database.
    """
    try:
        queries_collection = get_career_queries_collection()
        searches_collection = get_job_searches_collection()
        
        if not queries_collection or not searches_collection:
            return {"error": "Database not connected"}
        
        # Get total counts
        total_queries = await queries_collection.count_documents({})
        total_searches = await searches_collection.count_documents({})
        
        # Get counts for last 24 hours
        yesterday = datetime.utcnow() - timedelta(days=1)
        queries_24h = await queries_collection.count_documents({"timestamp": {"$gte": yesterday}})
        searches_24h = await searches_collection.count_documents({"timestamp": {"$gte": yesterday}})
        
        # Get most popular locations from queries
        pipeline = [
            {"$match": {"location": {"$ne": None}}},
            {"$group": {"_id": "$location", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
            {"$limit": 5}
        ]
        popular_locations = await queries_collection.aggregate(pipeline).to_list(length=5)
        
        return {
            "total_queries": total_queries,
            "total_job_searches": total_searches,
            "queries_last_24h": queries_24h,
            "job_searches_last_24h": searches_24h,
            "popular_locations": popular_locations
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve statistics: {str(e)}")


@router.delete("/clear")
async def clear_history():
    """
    Clear all query and job search history.
    ⚠️ USE WITH CAUTION - This will delete all stored data!
    """
    try:
        queries_collection = get_career_queries_collection()
        searches_collection = get_job_searches_collection()
        
        if not queries_collection or not searches_collection:
            return {"error": "Database not connected"}
        
        queries_result = await queries_collection.delete_many({})
        searches_result = await searches_collection.delete_many({})
        
        return {
            "message": "History cleared successfully",
            "queries_deleted": queries_result.deleted_count,
            "searches_deleted": searches_result.deleted_count
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to clear history: {str(e)}")


@router.get("/conversation/{session_id}")
async def get_conversation(session_id: str):
    """
    Get conversation history for a specific session.
    
    - **session_id**: The session ID to retrieve conversation for
    """
    try:
        collection = get_conversation_history_collection()
        if not collection:
            return {"error": "Database not connected", "messages": []}
        
        # Get all messages for this session
        cursor = collection.find({"session_id": session_id}).sort("timestamp", 1)
        messages = await cursor.to_list(length=None)
        
        # Convert ObjectId to string
        for msg in messages:
            msg["_id"] = str(msg["_id"])
        
        return {
            "session_id": session_id,
            "messages": messages,
            "count": len(messages)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve conversation: {str(e)}")


@router.delete("/conversation/{session_id}")
async def clear_conversation(session_id: str):
    """
    Clear conversation history for a specific session.
    Useful when user wants to start fresh.
    
    - **session_id**: The session ID to clear
    """
    try:
        collection = get_conversation_history_collection()
        if not collection:
            return {"error": "Database not connected"}
        
        result = await collection.delete_many({"session_id": session_id})
        
        return {
            "message": f"Conversation cleared for session {session_id}",
            "messages_deleted": result.deleted_count
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to clear conversation: {str(e)}")


@router.get("/sessions")
async def get_active_sessions(limit: int = Query(default=20, ge=1, le=100)):
    """
    Get list of recent active sessions.
    
    - **limit**: Number of sessions to return (default: 20)
    """
    try:
        collection = get_conversation_history_collection()
        if not collection:
            return {"error": "Database not connected", "sessions": []}
        
        # Aggregate to get unique sessions with last activity time
        pipeline = [
            {"$sort": {"timestamp": -1}},
            {"$group": {
                "_id": "$session_id",
                "last_activity": {"$first": "$timestamp"},
                "message_count": {"$sum": 1}
            }},
            {"$sort": {"last_activity": -1}},
            {"$limit": limit}
        ]
        
        sessions = await collection.aggregate(pipeline).to_list(length=limit)
        
        return {
            "sessions": sessions,
            "count": len(sessions)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to retrieve sessions: {str(e)}")
