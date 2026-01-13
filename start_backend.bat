@echo off
echo Starting Future Flow Careers Backend...
echo.
.venv\Scripts\python.exe -m uvicorn api.main:app --host 127.0.0.1 --port 8000 --reload
