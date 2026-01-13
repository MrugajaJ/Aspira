"""
MongoDB database configuration and connection management.
"""
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.server_api import ServerApi
import os
from dotenv import load_dotenv

load_dotenv()

# MongoDB connection settings
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
MONGODB_DB_NAME = os.getenv("MONGODB_DB_NAME", "future_flow_careers")

# Global MongoDB client and database instances
mongodb_client: AsyncIOMotorClient = None
mongodb_database = None


async def connect_to_mongodb():
    """
    Connect to MongoDB and initialize the database.
    Called on application startup.
    """
    global mongodb_client, mongodb_database
    
    try:
        # Create MongoDB client
        mongodb_client = AsyncIOMotorClient(
            MONGODB_URL,
            server_api=ServerApi('1') if "mongodb+srv" in MONGODB_URL else None
        )
        
        # Ping to verify connection
        await mongodb_client.admin.command('ping')
        print(f"✅ Connected to MongoDB at {MONGODB_URL}")
        
        # Get database instance
        mongodb_database = mongodb_client[MONGODB_DB_NAME]
        print(f"📊 Using database: {MONGODB_DB_NAME}")
        
        # Create indexes for better query performance
        await create_indexes()
        
    except Exception as e:
        print(f"❌ Failed to connect to MongoDB: {e}")
        print("⚠️  Application will continue without database functionality")
        # Don't raise exception - allow app to run without DB


async def close_mongodb_connection():
    """
    Close MongoDB connection.
    Called on application shutdown.
    """
    global mongodb_client
    
    if mongodb_client:
        mongodb_client.close()
        print("👋 Closed MongoDB connection")


async def create_indexes():
    """
    Create database indexes for better query performance.
    """
    try:
        # Career queries collection indexes
        await mongodb_database.career_queries.create_index("timestamp")
        await mongodb_database.career_queries.create_index("query")
        
        # Job searches collection indexes
        await mongodb_database.job_searches.create_index("timestamp")
        await mongodb_database.job_searches.create_index([("role", 1), ("location", 1)])
        
        # User sessions collection indexes (for future user tracking)
        await mongodb_database.user_sessions.create_index("session_id")
        await mongodb_database.user_sessions.create_index("created_at")
        
        # Conversation history collection indexes
        await mongodb_database.conversation_history.create_index("session_id")
        await mongodb_database.conversation_history.create_index("timestamp")
        await mongodb_database.conversation_history.create_index([("session_id", 1), ("timestamp", 1)])
        
        print("✅ Created database indexes")
    except Exception as e:
        print(f"⚠️  Failed to create indexes: {e}")


def get_database():
    """
    Get the MongoDB database instance.
    Returns None if not connected.
    """
    return mongodb_database


# Collection helper functions
def get_career_queries_collection():
    """Get career queries collection."""
    if mongodb_database is not None:
        return mongodb_database.career_queries
    return None


def get_job_searches_collection():
    """Get job searches collection."""
    if mongodb_database is not None:
        return mongodb_database.job_searches
    return None


def get_user_sessions_collection():
    """Get user sessions collection."""
    if mongodb_database is not None:
        return mongodb_database.user_sessions
    return None


def get_conversation_history_collection():
    """Get conversation history collection."""
    if mongodb_database is not None:
        return mongodb_database.conversation_history
    return None
