from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
from database import engine, get_db

# Create all database tables on startup
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Task Dashboard API",
    description="Microservice API for the Interactive Dynamic Task Dashboard Platform",
    version="1.0.0",
)

# ──────────────────────────────────────────────
# CORS — allow the Vite dev server (port 5173)
# and any localhost port during development.
# Tighten origins list for production deployment.
# ──────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── CREATE ──────────────────────────────────────
@app.post(
    "/api/tasks",
    response_model=schemas.TaskResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new task",
)
def create_task(task_in: schemas.TaskCreate, db: Session = Depends(get_db)):
    task = models.Task(**task_in.model_dump())
    db.add(task)
    db.commit()
    db.refresh(task)
    return task


# ── READ (all) ──────────────────────────────────
@app.get(
    "/api/tasks",
    response_model=List[schemas.TaskResponse],
    summary="Retrieve all tasks",
)
def get_tasks(db: Session = Depends(get_db)):
    return db.query(models.Task).order_by(models.Task.created_at.desc()).all()


# ── READ (single) ───────────────────────────────
@app.get(
    "/api/tasks/{task_id}",
    response_model=schemas.TaskResponse,
    summary="Retrieve a single task by ID",
)
def get_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail=f"Task {task_id} not found")
    return task


# ── UPDATE ──────────────────────────────────────
@app.put(
    "/api/tasks/{task_id}",
    response_model=schemas.TaskResponse,
    summary="Update a task's details or status",
)
def update_task(task_id: int, task_in: schemas.TaskUpdate, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail=f"Task {task_id} not found")

    update_data = task_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(task, field, value)

    db.commit()
    db.refresh(task)
    return task


# ── DELETE ──────────────────────────────────────
@app.delete(
    "/api/tasks/{task_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Permanently remove a task",
)
def delete_task(task_id: int, db: Session = Depends(get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail=f"Task {task_id} not found")

    db.delete(task)
    db.commit()


# ── HEALTH ──────────────────────────────────────
@app.get("/health", summary="Health check")
def health():
    return {"status": "ok", "service": "task-dashboard-api"}
