"""Utility: show_conversation.py
Usage:
  # Show last N messages for a session
  .venv\Scripts\python.exe scripts\show_conversation.py --session-id abc123 --limit 50

  # Show most recent sessions (aggregated)
  .venv\Scripts\python.exe scripts\show_conversation.py --recent-sessions 10

This script uses pymongo and reads MONGODB_URL and MONGODB_DB_NAME from your .env file.
"""
import os
import json
import argparse
from pprint import pprint
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "future_flow_careers")


def connect():
    client = MongoClient(MONGODB_URL)
    db = client[MONGODB_DB_NAME]
    return db


def show_conversation(session_id: str, limit: int = 100):
    db = connect()
    coll = db.get_collection("conversation_history")
    cursor = coll.find({"session_id": session_id}).sort("timestamp", 1).limit(limit)
    docs = list(cursor)
    if not docs:
        print(f"No conversation messages found for session_id={session_id}")
        return
    print(f"Found {len(docs)} messages for session {session_id}:\n")
    for d in docs:
        d["_id"] = str(d.get("_id"))
        # timestamp may be a datetime, convert to isoformat if present
        if d.get("timestamp") is not None:
            try:
                d["timestamp"] = d["timestamp"].isoformat()
            except Exception:
                pass
        pprint(d)


def list_recent_sessions(limit: int = 20):
    db = connect()
    coll = db.get_collection("conversation_history")
    pipeline = [
        {"$sort": {"timestamp": -1}},
        {"$group": {"_id": "$session_id", "last_activity": {"$first": "$timestamp"}, "count": {"$sum": 1}}},
        {"$sort": {"last_activity": -1}},
        {"$limit": limit}
    ]
    rows = list(coll.aggregate(pipeline))
    if not rows:
        print("No sessions found in conversation_history collection")
        return
    print(f"Recent {len(rows)} sessions:\n")
    for r in rows:
        r["last_activity"] = r["last_activity"].isoformat() if r.get("last_activity") else None
        pprint(r)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Show MongoDB conversation history for the app")
    parser.add_argument("--session-id", dest="session_id", help="Session ID to show messages for")
    parser.add_argument("--limit", dest="limit", type=int, default=100, help="Max messages to return")
    parser.add_argument("--recent-sessions", dest="recent_sessions", type=int, help="Show recent session summary (count)")

    args = parser.parse_args()

    if args.session_id:
        show_conversation(args.session_id, args.limit)
    elif args.recent_sessions:
        list_recent_sessions(args.recent_sessions)
    else:
        parser.print_help()
