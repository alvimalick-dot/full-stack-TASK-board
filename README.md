# TaskBoard — Interactive Dynamic Task Dashboard

A full-stack task management platform built with **FastAPI** (Python) + **React** (Vite). Supports full CRUD operations with a live Kanban-style board grouped by task status.

---

## Project Structure

```
taskboard/
│
├── backend/                  # FastAPI Microservice
│   ├── main.py               # API routes (CRUD endpoints)
│   ├── database.py           # SQLAlchemy engine & session
│   ├── models.py             # Task table schema
│   ├── schemas.py            # Pydantic request/response validation
│   └── requirements.txt      # Python dependencies
│
├── frontend/                 # React (Vite) Application
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx           # Root state + async fetch logic
│       ├── App.css           # Global dark theme tokens
│       ├── main.jsx          # React entry point
│       └── components/
│           ├── TaskColumn    # Kanban column per status
│           ├── TaskCard      # Individual task card with actions
│           ├── TaskModal     # Create / Edit modal form
│           └── Toast         # Notification component
│
└── package.json              # Root — runs both servers via concurrently
```

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Backend   | Python 3.10+, FastAPI, Uvicorn    |
| Database  | SQLite via SQLAlchemy ORM         |
| Validation| Pydantic v2                       |
| Frontend  | React 18, Vite 5                  |
| Styling   | Pure CSS (custom dark theme)      |
| Runner    | concurrently (npm)                |

---

## Prerequisites

Make sure these are installed before you begin:

| Tool       | Check Command        | Minimum Version |
|------------|----------------------|-----------------|
| Python     | `python --version`   | 3.10+           |
| pip        | `pip --version`      | any             |
| Node.js    | `node --version`     | 18+             |
| npm        | `npm --version`      | any             |

---

## One-Time Setup

Run these **once** after extracting the zip:

### 1. Backend — create virtual environment & install dependencies

```bash
cd taskboard/backend

# Create virtual environment
python -m venv venv

# Activate it
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac / Linux

# Install packages
pip install -r requirements.txt

# Go back to root
cd ../..
```

### 2. Frontend + concurrently — install Node packages

```bash
cd taskboard
npm install
```

---

## Running the App

From the `taskboard/` root folder, run:

```bash
npm start
```

This starts **both servers simultaneously**:

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:5173        |
| Backend  | http://localhost:8000/api/tasks       |



Open **http://localhost:5173** in your browser.

---

## API Endpoints

| Method | Endpoint            | Description          |
|--------|---------------------|----------------------|
| GET    | `/api/tasks`        | Fetch all tasks      |
| POST   | `/api/tasks`        | Create a new task    |
| PUT    | `/api/tasks/{id}`   | Update a task        |
| DELETE | `/api/tasks/{id}`   | Delete a task        |
| GET    | `/health`           | Health check         |

### Example — Create Task

```bash
curl -X POST http://localhost:8000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Fix login bug", "description": "Repro on Safari", "status": "Pending"}'
```

### Task Status Values

```
Pending  →  In Progress  →  Completed
```

---

## Features

- **Kanban Board** — three columns: Pending, In Progress, Completed
- **Add Task** — modal form with title, description, and status selector
- **Edit Task** — click Edit on any card to update details
- **Cycle Status** — click the status button on a card to advance it to the next stage
- **Delete Task** — remove any task with the × button
- **Live Feedback** — loading indicators and toast notifications on every action
- **Auto Docs** — FastAPI generates Swagger UI at `/docs` automatically
- **Persistent Storage** — SQLite database (`tasks.db`) created automatically on first run

---

## Database

SQLite is used by default — no setup required. The database file `tasks.db` is created automatically inside the `backend/` folder on first run.

To switch to PostgreSQL, update `DATABASE_URL` in `database.py`:

```python
DATABASE_URL = "postgresql://user:password@localhost/taskboard"
```

And install the driver:

```bash
pip install psycopg2-binary
```

---

## Troubleshooting

**Backend won't start**
- Make sure your virtual environment is activated before running `npm start`
- Confirm Python 3.10+ is installed: `python --version`

**Frontend can't reach the API**
- Both servers must be running at the same time
- Check that the backend is on port `8000` (default)
- CORS is pre-configured for `localhost:5173` and `localhost:3000`

**`npm start` command not found**
- Run `npm install` from the `taskboard/` root first

---

## Author

Built for **TASK 3: Interactive Dynamic Task Dashboard Platform**
Full-stack CRUD application — FastAPI microservice + React async frontend
