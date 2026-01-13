# Issues:
# 1. Limited error handling
# 2. Hardcoded model
# Improved version:
import requests
import logging
from conf import GROQ_API_KEY
from typing import Optional, List, Dict

logger = logging.getLogger(__name__)


def get_groq_response(user_input: str, model: str = "llama-3.1-8b-instant", conversation_history: Optional[List[Dict[str, str]]] = None) -> str:
    """Call the Groq/OpenAI-compatible endpoint and return a text reply.
    
    Args:
        user_input: The user's current message
        model: The AI model to use
        conversation_history: Optional list of previous messages [{"role": "user"/"assistant", "content": "..."}]

    Returns a user-friendly error message when the call fails.
    """
    if not GROQ_API_KEY:
        logger.error("GROQ_API_KEY is not set. Set the GROQ_API_KEY env var.")
        return "AI service API key not configured. Please set GROQ_API_KEY."

    url = "https://api.groq.com/openai/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {GROQ_API_KEY}",
        "Content-Type": "application/json"
    }

    # Build messages array with conversation history
    messages = [
        {"role": "system", "content": (
            "You are a smart, kind career counselor AI. "
            "Answer user questions about their future, jobs, majors, or skills. "
            "Be empathetic, practical, and motivational. Give career paths and explain why. "
            "Remember previous context from the conversation to provide personalized advice."
        )}
    ]
    
    # Add conversation history if provided
    if conversation_history:
        messages.extend(conversation_history)
    
    # Add current user message
    messages.append({"role": "user", "content": user_input})

    payload = {
        "model": model,
        "messages": messages,
        "temperature": 0.7,
        "max_tokens": 1000
    }

    try:
        response = requests.post(url, headers=headers, json=payload, timeout=15)
        response.raise_for_status()
        data = response.json()
        # Defensive checks for response shape
        choices = data.get("choices") or []
        if not choices:
            logger.error("AI service returned empty choices: %s", data)
            return "AI service returned an unexpected response."
        message = choices[0].get("message", {})
        return message.get("content", "")
    except requests.exceptions.Timeout:
        logger.exception("Timeout while calling AI service")
        return "Request to AI service timed out. Please try again."
    except requests.exceptions.HTTPError as e:
        logger.exception("HTTP error from AI service: %s", e)
        return f"AI service error: {e.response.status_code} {e.response.text}"
    except requests.exceptions.RequestException as e:
        logger.exception("Error communicating with AI service: %s", e)
        return f"Error communicating with AI service: {str(e)}"