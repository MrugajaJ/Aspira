# Future Flow Careers

AI-powered career exploration and job search platform with conversation memory and MongoDB integration.

## Quick summary
- Backend code has been reorganized under `backend/` (contains the FastAPI app and utilities).
- Frontend remains in `Frontend/` (unchanged).
- Docs have a `docs/` folder containing conversation-memory documentation.

## How to run

1. Start MongoDB (or use Atlas). Ensure `.env` has your `MONGODB_URL` and `MONGODB_DB_NAME`.
2. Start the backend:

```powershell
start_backend.bat
```

3. Start the frontend in a separate terminal:

```powershell
start_frontend.bat
```

4. Backend API docs: http://127.0.0.1:8000/docs

## New project structure

```
future-flow-careers/
├── backend/              # FastAPI backend and utilities
│   ├── api/             # FastAPI application (routes, schemas)
│   └── utils/           # backend helper modules (db, processing, visualizer)
├── Frontend/            # React + Vite frontend (unchanged)
├── docs/                # Project documentation (moved conversation memory docs)
├── .env                 # Environment variables
├── start_backend.bat    # Backend startup script (left at repo root)
└── start_frontend.bat   # Frontend startup script (left at repo root)
```

## Notes & follow-ups

- I moved the Python backend code into `backend/` and updated imports so the app can be started with the existing `start_backend.bat` and `run_server.py` (these still live at the repo root). The FastAPI app is now `backend.api.main`.
- I left `conf.py` at the repository root so existing imports that do `from conf import ...` continue to work without further changes.
- I did not rename `Frontend/` to `frontend/` to avoid copying a large number of frontend files in this operation; the folder is intentionally left as-is. If you'd like I can do a proper case-only rename or full move next.

Commit message used: "aspira with db"

