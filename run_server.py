import os
import sys
import uvicorn
from dotenv import load_dotenv

# Load environment variables and fail fast if required secrets are missing.
load_dotenv()

REQUIRED_ENV_VARS = ["GROQ_API_KEY", "ADZUNA_APP_ID", "ADZUNA_APP_KEY"]


def _verify_env_vars() -> None:
    missing = [var for var in REQUIRED_ENV_VARS if not os.environ.get(var)]
    if missing:
        formatted = ", ".join(missing)
        raise RuntimeError(f"Missing required environment variables: {formatted}")


if __name__ == "__main__":
    try:
        _verify_env_vars()
        uvicorn.run(
            "backend.api.main:app",
            host="0.0.0.0",
            port=8000,
            reload=False,  # Disable reload for stability
            log_level="info"
        )
    except KeyboardInterrupt:
        print("\nShutting down gracefully...")
        sys.exit(0)
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)
