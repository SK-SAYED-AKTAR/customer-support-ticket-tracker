from pydantic import BaseModel, EmailStr, Field
from enum import Enum
from datetime import datetime
from typing import Optional


class Priority(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    HIGH = "HIGH"


class Status(str, Enum):
    OPEN = "OPEN"
    IN_PROGRESS = "IN_PROGRESS"
    RESOLVED = "RESOLVED"


# Allowed status transitions: OPEN -> IN_PROGRESS -> RESOLVED
ALLOWED_TRANSITIONS = {
    Status.OPEN: Status.IN_PROGRESS,
    Status.IN_PROGRESS: Status.RESOLVED,
}


class TicketCreate(BaseModel):
    customer_name: str = Field(..., min_length=1, max_length=100)
    customer_email: str = Field(..., min_length=1)
    subject: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1)
    priority: Priority


class TicketUpdate(BaseModel):
    status: Status


class Ticket(BaseModel):
    id: str
    customer_name: str
    customer_email: str
    subject: str
    description: str
    priority: Priority
    status: Status
    created_at: datetime
