import os
from dotenv import load_dotenv

# Load environment variables from .env file when present.
load_dotenv()

# Strictly read secrets from the environment; never ship fallback keys.
GROQ_API_KEY = os.environ.get("GROQ_API_KEY")

# PINECONE_API_KEY = os.environ.get("PINECONE_API_KEY")
# PINECONE_INDEX_NAME = "career-suggestions"
ADZUNA_APP_ID = os.environ.get("ADZUNA_APP_ID")
ADZUNA_APP_KEY = os.environ.get("ADZUNA_APP_KEY")
COUNTRY = os.environ.get("COUNTRY", "us")