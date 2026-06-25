from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime

# Valid status values as a literal type for strict validation
TaskStatus = Literal["Pending", "In Progress", "Completed"]


class TaskBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=255, example="Design landing page")
    description: Optional[str] = Field(default="", example="Create wireframes and mockups")
    status: TaskStatus = Field(default="Pending", example="Pending")


class TaskCreate(TaskBase):
    """Schema for POST /api/tasks — all fields required except status."""
    pass


class TaskUpdate(BaseModel):
    """Schema for PUT /api/tasks/{id} — all fields optional for partial updates."""
    title: Optional[str] = Field(None, min_length=1, max_length=255)
    description: Optional[str] = None
    status: Optional[TaskStatus] = None


class TaskResponse(TaskBase):
    """Schema for all API responses that include a task object."""
    id: int
    created_at: datetime

    class Config:
        from_attributes = True  # Enables ORM mode (pydantic v2)
